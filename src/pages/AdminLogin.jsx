import { useEffect, useMemo, useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { API_BASE } from "../config/api.js"

export default function AdminLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState("")

  const canSubmit = useMemo(() => email.trim() && password.trim(), [email, password])

  useEffect(() => {
    fetch(`${API_BASE}/api/admin/me`, { credentials: "include" })
      .then((r) => r.json())
      .then((j) => {
        if (j?.ok) window.location.hash = "#/admin/dashboard"
      })
      .catch(() => {})
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
          rememberMe,
        }),
      })

      const json = await res.json()
      if (!json?.ok) {
        setError(json?.error?.message || "Login failed. Please try again.")
        return
      }

      window.location.hash = "#/admin/dashboard"
    } catch {
      setError("Network error. Please try again.")
    }
  }

  return (
    <main className="min-h-screen bg-[#0f1726] pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="hidden lg:block">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/80 text-sm">
                <span className="w-2 h-2 rounded-full bg-[#c17a5c]" />
                Admin Access
              </div>
              <h1 className="mt-6 text-5xl font-light tracking-wide text-white">HACOTECH Admin</h1>
              <p className="mt-4 text-white/70 leading-relaxed max-w-lg">
                Sign in to manage your website gallery.
              </p>

              
            </div>
          </div>

          <div className="w-full">
            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
              <div className="p-8 md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-semibold text-white">Login</h2>
                    <p className="mt-2 text-white/70">Enter your admin credentials to continue.</p>
                  </div>
                  <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 border border-white/10">
                    <svg className="w-6 h-6 text-[#c17a5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12a4 4 0 100-8 4 4 0 000 8zm6 8a6 6 0 10-12 0" />
                    </svg>
                  </div>
                </div>

                {error && (
                  <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-100">
                    <div className="text-sm font-medium">Login failed</div>
                    <div className="text-sm text-red-100/80 mt-1">{error}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/90">Admin Email</label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      required
                      placeholder="admin@yourdomain.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#c17a5c]/60"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/90">Password</label>
                    <div className="relative">
                      <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="Enter password"
                        className="w-full px-4 pr-12 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#c17a5c]/60"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        title={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <label className="inline-flex items-center gap-2 text-sm text-white/75 select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded border-white/20 bg-white/10"
                      />
                      Remember Me
                    </label>
                    <a href="#/" className="text-sm text-white/70 hover:text-white transition-colors">
                      Back to website
                    </a>
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all shadow-[0_10px_24px_rgba(193,122,92,0.25)] ${
                      canSubmit
                        ? "bg-[#c17a5c] text-white hover:bg-[#a86247]"
                        : "bg-white/10 text-white/40 cursor-not-allowed"
                    }`}
                  >
                    Sign In
                  </button>

                  <div className="pt-2 text-xs text-white/40">
                    Use the admin credentials configured on the server.
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
