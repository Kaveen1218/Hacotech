import { useEffect, useMemo, useRef, useState } from "react"
import { API_BASE } from "../config/api.js"

export default function AdminDashboard() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState("")
  const [status, setStatus] = useState("idle")
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState("")
  const [uploaded, setUploaded] = useState([])

  const uploadXhrRef = useRef(null)

  const canUpload = useMemo(() => status !== "uploading" && Boolean(file), [status, file])

  useEffect(() => {
    fetch(`${API_BASE}/api/admin/me`, { credentials: "include" })
      .then((r) => r.json())
      .then((j) => {
        if (!j?.ok) window.location.hash = "#/admin/login"
      })
      .catch(() => {
        window.location.hash = "#/admin/login"
      })
  }, [])

  const refreshGallery = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/gallery`, { credentials: "include" })
      const json = await res.json()
      if (!json?.ok) return

      const images = Array.isArray(json?.data?.images) ? json.data.images : []
      setUploaded(
        images
          .filter((img) => img?.url)
          .map((img) => ({
            id: img.id || `${img.source || "image"}:${img.url}`,
            name: img.name || img.originalFilename || "Image",
            url: img.url,
            createdAt: img.createdAt || "",
          })),
      )
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    refreshGallery()
  }, [])

  useEffect(() => {
    return () => {
      if (uploadXhrRef.current) {
        uploadXhrRef.current.abort()
        uploadXhrRef.current = null
      }
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/api/admin/logout`, { method: "POST", credentials: "include" })
    } catch {
      // ignore
    }
    window.location.hash = "#/admin/login"
  }

  const validateFile = (f) => {
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    const maxSize = 5 * 1024 * 1024

    if (!allowed.includes(f.type)) return "Only JPG, JPEG, PNG, and WEBP files are allowed."
    if (f.size > maxSize) return "Max file size is 5MB."
    return ""
  }

  const onPickFile = (e) => {
    setError("")
    setStatus("idle")
    setProgress(0)

    const f = e.target.files?.[0]
    if (!f) {
      setFile(null)
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl("")
      return
    }

    const validationError = validateFile(f)
    if (validationError) {
      setFile(null)
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl("")
      setError(validationError)
      return
    }

    setFile(f)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(f))
  }

  const startUpload = () => {
    if (!file) return
    setError("")
    setStatus("uploading")
    setProgress(0)

    if (uploadXhrRef.current) {
      uploadXhrRef.current.abort()
      uploadXhrRef.current = null
    }

    const form = new FormData()
    form.append("file", file)

    const xhr = new XMLHttpRequest()
    uploadXhrRef.current = xhr

    xhr.open("POST", `${API_BASE}/api/admin/gallery/upload`)
    xhr.withCredentials = true

    xhr.upload.onprogress = (evt) => {
      if (!evt.lengthComputable) return
      const pct = Math.max(0, Math.min(100, Math.round((evt.loaded / evt.total) * 100)))
      setProgress(pct)
    }

    xhr.onload = async () => {
      uploadXhrRef.current = null
      try {
        const json = JSON.parse(xhr.responseText || "{}")
        if (xhr.status === 401) {
          window.location.hash = "#/admin/login"
          return
        }
        if (!json?.ok) {
          setStatus("idle")
          setError(json?.error?.message || "Upload failed.")
          return
        }

        setStatus("success")
        setProgress(100)
        setFile(null)
        await refreshGallery()
      } catch {
        setStatus("idle")
        setError("Upload failed. Please try again.")
      }
    }

    xhr.onerror = () => {
      uploadXhrRef.current = null
      setStatus("idle")
      setError("Network error. Please try again.")
    }

    xhr.send(form)
  }

  return (
    <div className="min-h-screen bg-[#0f1726] pt-24 pb-16">
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#0f1726]/92 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-[#c17a5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12a4 4 0 100-8 4 4 0 000 8zm6 8a6 6 0 10-12 0" />
              </svg>
            </span>
            <div>
              <div className="text-white font-semibold tracking-wide">Admin Dashboard</div>
              <div className="text-white/55 text-xs">HACOTECH PROOFING</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2 ml-auto">
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/75 text-sm">Upload Gallery Images</span>
            <button
              type="button"
              onClick={logout}
              className="ml-2 px-5 py-2 rounded-full bg-white text-[#1a2332] hover:bg-[#c17a5c] hover:text-white transition-all text-sm font-semibold"
            >
              Logout
            </button>
          </nav>

          <button
            type="button"
            onClick={logout}
            className="md:hidden ml-auto px-4 py-2 rounded-full bg-white text-[#1a2332] hover:bg-[#c17a5c] hover:text-white transition-all text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.35)] overflow-hidden">
              <div className="p-6 md:p-8 border-b border-white/10">
                <h1 className="text-3xl md:text-4xl font-light tracking-wide text-white">Upload Gallery Images</h1>
                <p className="mt-3 text-white/70 max-w-2xl">
                  Upload a single image, preview it, and submit.
                </p>
              </div>

              <div className="p-6 md:p-8">
                {error && (
                  <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-100">
                    <div className="text-sm font-medium">Upload blocked</div>
                    <div className="text-sm text-red-100/80 mt-1">{error}</div>
                  </div>
                )}

                {status === "success" && (
                  <div className="mb-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-emerald-50">
                    <div className="text-sm font-medium">Upload complete</div>
                    <div className="text-sm text-emerald-50/80 mt-1">Image is now available in the gallery preview below.</div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <div>
                    <label className="text-sm font-medium text-white/85">Select Image</label>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      onChange={onPickFile}
                      className="mt-2 block w-full text-sm text-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-white file:text-[#1a2332] hover:file:bg-[#c17a5c] hover:file:text-white file:transition-all"
                    />
                    <div className="mt-3 text-xs text-white/45">Allowed: JPG, JPEG, PNG, WEBP. Max size: 5MB.</div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={startUpload}
                        disabled={!canUpload}
                        className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all shadow-[0_10px_24px_rgba(193,122,92,0.25)] ${
                          canUpload
                            ? "bg-[#c17a5c] text-white hover:bg-[#a86247]"
                            : "bg-white/10 text-white/40 cursor-not-allowed"
                        }`}
                      >
                        {status === "uploading" ? "Uploading..." : "Upload"}
                      </button>

                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs text-white/55">
                          <span>Cloudinary progress</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-2 rounded-full bg-[#c17a5c] transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium text-white/85">Preview</div>
                    <div className="mt-2 rounded-2xl border border-white/10 bg-black/20 overflow-hidden aspect-[4/3] flex items-center justify-center">
                      {previewUrl ? (
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-white/40 text-sm">No file selected</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-1">
            <div className="rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.35)] overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-xl font-semibold text-white">Gallery Preview</h2>
                <p className="mt-2 text-white/60 text-sm">Uploaded images appear here.</p>
              </div>

              <div className="p-4">
                {uploaded.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/50 text-sm">
                    No uploads yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {uploaded.map((img) => (
                      <div key={img.id} className="rounded-2xl overflow-hidden border border-white/10 bg-black/20 aspect-square">
                        <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
