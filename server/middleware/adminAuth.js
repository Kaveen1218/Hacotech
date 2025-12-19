import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const COOKIE_NAME = "admin_token"

export async function verifyAdminPassword(email, password) {
  const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase()
  const passwordHash = process.env.ADMIN_PASSWORD_HASH || ""

  if (!adminEmail || !passwordHash) return false
  if ((email || "").trim().toLowerCase() !== adminEmail) return false

  return bcrypt.compare(password, passwordHash)
}

export function signAdminToken(payload) {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error("JWT_SECRET is missing")

  return jwt.sign({ ...payload, role: "admin" }, secret, { expiresIn: "14d" })
}

export function requireAdminAuth(req, res, next) {
  try {
    const secret = process.env.JWT_SECRET
    if (!secret) {
      return res.status(500).json({ ok: false, error: { code: "SERVER", message: "JWT misconfigured." } })
    }

    const token = req.cookies?.[COOKIE_NAME]
    if (!token) {
      return res.status(401).json({ ok: false, error: { code: "AUTH", message: "Not authenticated." } })
    }

    const decoded = jwt.verify(token, secret)
    if (!decoded || decoded.role !== "admin") {
      return res.status(401).json({ ok: false, error: { code: "AUTH", message: "Invalid session." } })
    }

    req.admin = { email: decoded.email }
    return next()
  } catch {
    return res.status(401).json({ ok: false, error: { code: "AUTH", message: "Session expired." } })
  }
}
