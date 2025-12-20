import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import multer from "multer"
import nodemailer from "nodemailer"
import path from "path"
import { fileURLToPath } from "url"
import { cloudinary } from "../server/lib/cloudinary.js"
import { requireAdminAuth, signAdminToken, verifyAdminPassword } from "../server/middleware/adminAuth.js"
import { addCloudUpload, listCloudUploads } from "../server/lib/uploadsStore.js"
import { listLocalGalleryImages } from "../server/lib/localGallery.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.resolve(process.cwd(), ".env") })
dotenv.config({ path: path.resolve(process.cwd(), "server", ".env") })
dotenv.config({ path: path.resolve(__dirname, ".env") })

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const app = express()
const router = express.Router()

const PORT = Number(process.env.PORT || 5050)
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:1218"

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
)
app.use(express.json({ limit: "1mb" }))
app.use(cookieParser())

app.use("/", express.static(path.resolve(__dirname, "..", "public")))

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowed = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"])
    if (!allowed.has(file.mimetype)) {
      cb(new Error("Only JPG, JPEG, PNG, and WEBP files are allowed."))
      return
    }
    cb(null, true)
  },
})

function setAuthCookie(res, token, rememberMe) {
  const isProd = process.env.NODE_ENV === "production"
  const maxAge = rememberMe ? 1000 * 60 * 60 * 24 * 14 : 1000 * 60 * 60 * 8

  res.cookie("admin_token", token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge,
    path: "/",
  })
}

function sanitizeText(value, { maxLen } = {}) {
  if (value === null || value === undefined) return ""
  const str = String(value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  if (typeof maxLen === "number" && maxLen > 0) return str.slice(0, maxLen)
  return str
}

function sanitizeEmail(value) {
  return sanitizeText(value, { maxLen: 200 }).toLowerCase()
}

function sanitizePhone(value) {
  const raw = sanitizeText(value, { maxLen: 40 })
  return raw.replace(/[^0-9+]/g, "")
}

function isValidEmail(email) {
  if (!email) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
}

function validateRequired(payload, fields) {
  for (const field of fields) {
    if (!payload[field]) return field
  }
  return ""
}

function getRequestIp(req) {
  const xfwd = req.headers["x-forwarded-for"]
  if (typeof xfwd === "string" && xfwd.length) return xfwd.split(",")[0].trim()
  return req.ip
}

function formatTimestamp(iso) {
  const d = iso ? new Date(iso) : new Date()
  const pad = (n) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function getMailTransport() {
  const user = process.env.SMTP_USERNAME
  const pass = process.env.SMTP_PASSWORD
  if (!user || !pass) return null

  const host = process.env.SMTP_HOST || "smtp.gmail.com"
  const port = Number(process.env.SMTP_PORT || 465)
  const secure = String(process.env.SMTP_SECURE || "true").toLowerCase() === "true"

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  })
}

async function sendAdminEmail({ subject, html }) {
  const to = process.env.ADMIN_EMAIL
  const transport = getMailTransport()
  if (!to) throw new Error("ADMIN_EMAIL is not configured.")
  if (!transport) throw new Error("SMTP is not configured.")

  const from = process.env.FROM_EMAIL || process.env.SMTP_USERNAME || to
  try {
    await transport.sendMail({
      from,
      to,
      subject,
      html,
    })
  } catch (err) {
    console.error("Email send failed", {
      subject,
      to,
      from,
      code: err?.code,
      response: err?.response,
      message: err?.message,
    })
    throw new Error(err?.message ? `Email send failed: ${err.message}` : "Email send failed")
  }

  return { ok: true }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

function buildEmailHtml({ heading, fields, receivedAt, ip }) {
  const normalized = (fields || []).filter((f) => f && f.value)

  const emailValue = normalized.find((f) => String(f.label).toLowerCase() === "email")?.value || ""
  const phoneValue = normalized.find((f) => String(f.label).toLowerCase() === "phone")?.value || ""

  const rows = normalized
    .map((f) => {
      return `
        <tr>
          <td style="padding:10px 14px;border-top:1px solid #e9e9ee;width:180px;color:#5b5f6a;font-size:12px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;vertical-align:top">${escapeHtml(
            f.label,
          )}</td>
          <td style="padding:10px 14px;border-top:1px solid #e9e9ee;color:#111827;font-size:14px;vertical-align:top">${escapeHtml(
            f.value,
          )}</td>
        </tr>
      `.trim()
    })
    .join("")

  const meta = [
    receivedAt ? `Received: ${escapeHtml(receivedAt)}` : "",
    ip ? `IP: ${escapeHtml(ip)}` : "",
  ]
    .filter(Boolean)
    .join(" • ")

  const actionButton = emailValue
    ? `
      <a
        href="mailto:${encodeURIComponent(String(emailValue))}"
        style="display:inline-block;background:#0b2a4a;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:999px;font-weight:700;font-size:14px"
      >
        Reply to customer
      </a>
    `.trim()
    : phoneValue
      ? `
      <a
        href="tel:${encodeURIComponent(String(phoneValue))}"
        style="display:inline-block;background:#0b2a4a;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:999px;font-weight:700;font-size:14px"
      >
        Call customer
      </a>
    `.trim()
      : ""

  return `
    <div style="margin:0;padding:0;background:#f3f4f6">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f3f4f6;padding:24px 12px">
        <tr>
          <td align="center">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="640" style="max-width:640px;width:100%">
              <tr>
                <td style="padding:10px 6px 16px 6px">
                  <div style="font-family:Arial,Helvetica,sans-serif;color:#0b2a4a;font-weight:900;font-size:22px;letter-spacing:0.2px">
                    HACOTECH PROOFING
                  </div>
                </td>
              </tr>
              <tr>
                <td style="background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 18px 60px rgba(26,35,50,0.14);border:1px solid #e9e9ee">
                  <div style="padding:22px 22px 0 22px">
                    <div style="font-family:Arial,Helvetica,sans-serif;color:#6b7280;font-size:12px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase">
                      New submission
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;color:#111827;font-size:26px;font-weight:900;line-height:1.2;margin:10px 0 6px 0">
                      ${escapeHtml(heading)}
                    </div>
                    ${meta ? `<div style="font-family:Arial,Helvetica,sans-serif;color:#6b7280;font-size:13px;margin:0 0 14px 0">${meta}</div>` : ""}
                    ${actionButton ? `<div style="margin:14px 0 18px 0">${actionButton}</div>` : ""}
                  </div>
                  <div style="padding:0 22px 22px 22px">
                    <div style="border:1px solid #e9e9ee;border-radius:14px;overflow:hidden">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse">
                        <tbody>
                          ${rows}
                        </tbody>
                      </table>
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;color:#6b7280;font-size:12px;margin-top:16px">
                      This message was sent from your website forms.
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 6px 0 6px">
                  <div style="font-family:Arial,Helvetica,sans-serif;color:#9ca3af;font-size:12px">
                    ${new Date().getFullYear()} HACOTECH PROOFING
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  `.trim()
}

router.post("/admin/login", async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body || {}

    if (!email || !password) {
      return res.status(400).json({ ok: false, error: { code: "VALIDATION", message: "Email and password are required." } })
    }

    const ok = await verifyAdminPassword(email, password)
    if (!ok) {
      return res.status(401).json({ ok: false, error: { code: "AUTH", message: "Invalid email or password." } })
    }

    const token = signAdminToken({ email })
    setAuthCookie(res, token, Boolean(rememberMe))

    return res.json({ ok: true, data: { email } })
  } catch (err) {
    return res.status(500).json({ ok: false, error: { code: "SERVER", message: "Login failed." } })
  }
})

router.post("/admin/logout", (req, res) => {
  res.clearCookie("admin_token", { path: "/" })
  return res.json({ ok: true })
})

router.get("/admin/me", requireAdminAuth, (req, res) => {
  return res.json({ ok: true, data: { email: req.admin?.email } })
})

router.post("/admin/gallery/upload", requireAdminAuth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ ok: false, error: { code: "VALIDATION", message: "File is required." } })
    }

    const folder = process.env.CLOUDINARY_FOLDER || "hacotech/gallery"

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "image",
          transformation: [{ quality: "auto", fetch_format: "auto" }],
        },
        (error, uploadResult) => {
          if (error) reject(error)
          else resolve(uploadResult)
        },
      )

      stream.end(req.file.buffer)
    })

    const record = {
      url: result.secure_url,
      publicId: result.public_id,
      createdAt: new Date().toISOString(),
      bytes: result.bytes,
      format: result.format,
      width: result.width,
      height: result.height,
      originalFilename: req.file.originalname,
    }

    await addCloudUpload(record)

    return res.json({ ok: true, data: { image: record } })
  } catch (err) {
    const message = err?.message?.includes("Only")
      ? err.message
      : "Upload failed. Please try again."

    return res.status(400).json({ ok: false, error: { code: "UPLOAD", message } })
  }
})

router.post("/forms/quote", async (req, res) => {
  try {
    const receivedAtIso = new Date().toISOString()
    const ip = getRequestIp(req)

    const payload = {
      firstName: sanitizeText(req.body?.firstName, { maxLen: 60 }),
      lastName: sanitizeText(req.body?.lastName, { maxLen: 60 }),
      email: sanitizeEmail(req.body?.email),
      phone: sanitizePhone(req.body?.phone),
      message: sanitizeText(req.body?.message, { maxLen: 1200 }),
      service: sanitizeText(req.body?.service, { maxLen: 120 }),
      location: sanitizeText(req.body?.location, { maxLen: 120 }),
    }

    const missing = validateRequired(payload, ["firstName", "lastName", "email", "phone", "service", "location", "message"])
    if (missing) {
      return res.status(400).json({ ok: false, error: `${missing} is required.` })
    }

    if (!isValidEmail(payload.email)) {
      return res.status(400).json({ ok: false, error: "Invalid email." })
    }

    const receivedAt = formatTimestamp(receivedAtIso)
    const fullName = `${payload.firstName} ${payload.lastName}`.trim()

    const emailHtml = buildEmailHtml({
      heading: "New Waterproofing Quote Request",
      receivedAt,
      ip,
      fields: [
        { label: "Name", value: fullName },
        { label: "Phone", value: payload.phone },
        { label: "Email", value: payload.email },
        { label: "Service", value: payload.service },
        { label: "Location", value: payload.location },
        { label: "Message", value: payload.message },
      ],
    })

    await sendAdminEmail({ subject: "New Waterproofing Quote Request", html: emailHtml })

    return res.json({ ok: true })
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || "Failed to submit." })
  }
})

router.post("/forms/consultation", async (req, res) => {
  try {
    const receivedAtIso = new Date().toISOString()
    const ip = getRequestIp(req)

    const payload = {
      firstName: sanitizeText(req.body?.firstName, { maxLen: 60 }),
      lastName: sanitizeText(req.body?.lastName, { maxLen: 60 }),
      email: sanitizeEmail(req.body?.email),
      phone: sanitizePhone(req.body?.phone),
      message: sanitizeText(req.body?.message, { maxLen: 1200 }),
      preferredDate: sanitizeText(req.body?.preferredDate, { maxLen: 40 }),
      preferredTime: sanitizeText(req.body?.preferredTime, { maxLen: 40 }),
    }

    const missing = validateRequired(payload, [
      "firstName",
      "lastName",
      "email",
      "phone",
      "preferredDate",
      "preferredTime",
      "message",
    ])
    if (missing) {
      return res.status(400).json({ ok: false, error: `${missing} is required.` })
    }

    if (!isValidEmail(payload.email)) {
      return res.status(400).json({ ok: false, error: "Invalid email." })
    }

    const receivedAt = formatTimestamp(receivedAtIso)
    const fullName = `${payload.firstName} ${payload.lastName}`.trim()

    const emailHtml = buildEmailHtml({
      heading: "New Consultation Call Request - Waterproofing Website",
      receivedAt,
      ip,
      fields: [
        { label: "Name", value: fullName },
        { label: "Phone", value: payload.phone },
        { label: "Email", value: payload.email },
        { label: "Preferred Date", value: payload.preferredDate },
        { label: "Preferred Time", value: payload.preferredTime },
        { label: "Message", value: payload.message },
      ],
    })

    await sendAdminEmail({ subject: "New Consultation Call Request - Waterproofing Website", html: emailHtml })

    return res.json({ ok: true })
  } catch (err) {
    console.error("/api/forms/consultation failed", err)
    return res.status(500).json({ ok: false, error: err?.message || "Failed to submit." })
  }
})

router.post("/forms/contact", async (req, res) => {
  try {
    const receivedAtIso = new Date().toISOString()
    const ip = getRequestIp(req)

    const payload = {
      firstName: sanitizeText(req.body?.firstName, { maxLen: 60 }),
      lastName: sanitizeText(req.body?.lastName, { maxLen: 60 }),
      email: sanitizeEmail(req.body?.email),
      phone: sanitizePhone(req.body?.phone),
      message: sanitizeText(req.body?.message, { maxLen: 1200 }),
    }

    const missing = validateRequired(payload, ["firstName", "lastName", "email", "phone", "message"])
    if (missing) {
      return res.status(400).json({ ok: false, error: `${missing} is required.` })
    }

    if (!isValidEmail(payload.email)) {
      return res.status(400).json({ ok: false, error: "Invalid email." })
    }

    const receivedAt = formatTimestamp(receivedAtIso)
    const fullName = `${payload.firstName} ${payload.lastName}`.trim()

    const emailHtml = buildEmailHtml({
      heading: "New Contact Request",
      receivedAt,
      ip,
      fields: [
        { label: "Name", value: fullName },
        { label: "Phone", value: payload.phone },
        { label: "Email", value: payload.email },
        { label: "Message", value: payload.message },
        { label: "Admin Contact Phone", value: "+91 98765 43210" },
      ],
    })

    await sendAdminEmail({ subject: "New Contact Request", html: emailHtml })

    return res.json({ ok: true })
  } catch (err) {
    console.error("/api/forms/contact failed", err)
    return res.status(500).json({ ok: false, error: err?.message || "Failed to submit." })
  }
})

router.get("/gallery", async (req, res) => {
  try {
    const local = await listLocalGalleryImages()
    const cloud = await listCloudUploads()

    const images = [
      ...local.map((i) => ({ source: "local", ...i })),
      ...cloud.map((i) => ({ source: "cloud", ...i })),
    ]

    return res.json({ ok: true, data: { images } })
  } catch (err) {
    return res.status(500).json({ ok: false, error: { code: "SERVER", message: "Failed to load gallery." } })
  }
})

app.use("/api", router)
app.use("/", router)

app.use((err, req, res, next) => {
  if (!err) return next()

  if (err instanceof multer.MulterError) {
    const message = err.code === "LIMIT_FILE_SIZE" ? "Max file size is 5MB." : "Upload failed."
    return res.status(400).json({ ok: false, error: { code: "UPLOAD", message } })
  }

  if (typeof err?.message === "string" && err.message.length) {
    return res.status(400).json({ ok: false, error: { code: "UPLOAD", message: err.message } })
  }

  return res.status(500).json({ ok: false, error: { code: "SERVER", message: "Server error." } })
})

export default app

// For local development
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`API server listening on http://localhost:${PORT}`)
  })
}
