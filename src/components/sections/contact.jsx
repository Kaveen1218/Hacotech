"use client"

import { CalendarIcon, Mail, MapPin, Phone, X } from "lucide-react"
import { parseDate } from "chrono-node"
import { useEffect, useMemo, useState } from "react"
import { API_BASE } from "../../config/api.js"
import { Calendar } from "../ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"

function Toast({ toast, onClose }) {
  if (!toast) return null

  const base =
    "fixed top-4 right-4 z-[200] max-w-sm rounded-xl border px-4 py-3 shadow-[0_18px_60px_rgba(26,35,50,0.18)]"
  const variant = toast.type === "success" ? "bg-emerald-600 text-white border-emerald-700" : "bg-red-600 text-white border-red-700"

  return (
    <button type="button" onClick={onClose} className={`${base} ${variant}`}>
      <div className="text-sm font-medium">{toast.message}</div>
    </button>
  )
}

function formatDate(date) {
  if (!date) return ""
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function ContactUsForm({ onSubmitted } = {}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    service: "",
    message: "",
  })

  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  const services = useMemo(
    () => [
      { value: "", label: "Select service" },
      { value: "terrace", label: "Terrace Waterproofing" },
      { value: "roof", label: "Roof Waterproofing" },
      { value: "basement", label: "Basement Waterproofing" },
      { value: "bathroom", label: "Bathroom Waterproofing" },
      { value: "tank", label: "Water Tank / Sump" },
      { value: "crack", label: "Crack Repair & Leakage Fix" },
      { value: "epoxy", label: "Epoxy Flooring / Coating" },
      { value: "chemical", label: "Chemical Waterproofing" },
      { value: "membrane", label: "Membrane Waterproofing" },
      { value: "pipe", label: "Pipe Wrapping / Coating" },
    ],
    [],
  )

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const showToast = (type, message) => {
    setToast({ type, message })
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 2500)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (submitting) return
    setSubmitting(true)

    try {
      const resp = await fetch(`${API_BASE}/api/forms/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await resp.json().catch(() => null)
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to submit.")
      }

      showToast("success", "Submitted successfully.")
      setFormData({ firstName: "", lastName: "", email: "", phone: "", location: "", service: "", message: "" })
      window.setTimeout(() => onSubmitted?.(), 900)
    } catch (err) {
      showToast("error", err?.message || "Failed to submit.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="rounded-2xl border border-[#1a2332]/15 shadow-[0_18px_60px_rgba(26,35,50,0.18)] overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(0,149,182,0.22), rgba(255,255,255,0.16))",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      <div className="p-8 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">First Name *</label>
              <input
                required
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter your first name"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Last Name *</label>
              <input
                required
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter your last name"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Your Email *</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Phone *</label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Location *</label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City / Area"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Service *</label>
            <input type="hidden" name="service" value={formData.service} required />
            <Select value={formData.service} onValueChange={(value) => setFormData((p) => ({ ...p, service: value }))}>
              <SelectTrigger className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50 h-auto">
                <SelectValue placeholder="Select service" />
              </SelectTrigger>
              <SelectContent className="bg-[#E8E4DC] border border-[#1a2332]/20">
                {services
                  .filter((s) => s.value)
                  .map((s) => (
                    <SelectItem
                      key={s.value}
                      value={s.value}
                      className="text-[#1a2332] focus:bg-[#0095B6]/10 focus:text-[#1a2332]"
                    >
                      {s.label}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Your Message *</label>
            <textarea
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about the leakage/seepage problem..."
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50 resize-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#c17a5c] text-white font-medium hover:bg-[#a86247] transition-colors shadow-[0_10px_24px_rgba(193,122,92,0.28)]"
            >
              Send
            </button>
          </div>
        </form>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}

function ConsultationForm({ onSubmitted } = {}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  })

  const [dateOpen, setDateOpen] = useState(false)
  const [dateText, setDateText] = useState("")
  const [selectedDate, setSelectedDate] = useState(undefined)
  const [month, setMonth] = useState(undefined)

  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!dateText && formData.preferredDate) {
      setDateText(formData.preferredDate)
      const parsed = parseDate(formData.preferredDate) || undefined
      setSelectedDate(parsed)
      setMonth(parsed)
    }
  }, [dateText, formData.preferredDate])

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const showToast = (type, message) => {
    setToast({ type, message })
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 2500)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (submitting) return
    setSubmitting(true)

    try {
      const resp = await fetch(`${API_BASE}/api/forms/consultation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await resp.json().catch(() => null)
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to submit.")
      }

      showToast("success", "Consultation request submitted.")
      setFormData({ firstName: "", lastName: "", email: "", phone: "", preferredDate: "", preferredTime: "", message: "" })
      window.setTimeout(() => onSubmitted?.(), 900)
    } catch (err) {
      showToast("error", err?.message || "Failed to submit.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="rounded-2xl border border-[#1a2332]/15 shadow-[0_18px_60px_rgba(26,35,50,0.18)] overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(0,149,182,0.22), rgba(255,255,255,0.16))",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      <div className="p-8 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">First Name *</label>
              <input
                required
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter your first name"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Last Name *</label>
              <input
                required
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter your last name"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Contact Number *</label>
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone"
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Your Email *</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Preferred Date *</label>
              <input type="hidden" name="preferredDate" value={formData.preferredDate} required />
              <div className="relative">
                <input
                  required
                  value={dateText}
                  placeholder="Tomorrow or next week"
                  className="w-full px-4 py-3 pr-10 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
                  onChange={(e) => {
                    const v = e.target.value
                    setDateText(v)
                    const parsed = parseDate(v)
                    if (parsed) {
                      setSelectedDate(parsed)
                      setMonth(parsed)
                      setFormData((p) => ({ ...p, preferredDate: formatDate(parsed) }))
                    } else {
                      setFormData((p) => ({ ...p, preferredDate: v }))
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault()
                      setDateOpen(true)
                    }
                  }}
                />
                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="absolute top-1/2 right-2 h-7 w-7 -translate-y-1/2 rounded-md hover:bg-black/5 flex items-center justify-center"
                      aria-label="Select date"
                    >
                      <CalendarIcon className="h-4 w-4 text-[#1a2332]/70" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto overflow-hidden p-0" align="end">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      captionLayout="dropdown"
                      month={month}
                      onMonthChange={setMonth}
                      onSelect={(d) => {
                        setSelectedDate(d || undefined)
                        setMonth(d || undefined)
                        const formatted = formatDate(d || undefined)
                        setDateText(formatted)
                        setFormData((p) => ({ ...p, preferredDate: formatted }))
                        setDateOpen(false)
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Preferred Time *</label>
              <input
                required
                type="time"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Your Message *</label>
            <textarea
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about the leakage/seepage problem..."
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50 resize-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#c17a5c] text-white font-medium hover:bg-[#a86247] transition-colors shadow-[0_10px_24px_rgba(193,122,92,0.28)]"
            >
              Book a Call
            </button>
          </div>
        </form>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}

function QuoteForm({ onSubmitted } = {}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    service: "",
    message: "",
  })

  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  const services = useMemo(
    () => [
      { value: "", label: "Select service" },
      { value: "terrace", label: "Terrace Waterproofing" },
      { value: "roof", label: "Roof Waterproofing" },
      { value: "basement", label: "Basement Waterproofing" },
      { value: "bathroom", label: "Bathroom Waterproofing" },
      { value: "tank", label: "Water Tank / Sump" },
      { value: "crack", label: "Crack Repair & Leakage Fix" },
      { value: "epoxy", label: "Epoxy Flooring / Coating" },
      { value: "chemical", label: "Chemical Waterproofing" },
      { value: "membrane", label: "Membrane Waterproofing" },
      { value: "pipe", label: "Pipe Wrapping / Coating" },
      { value: "other", label: "Other" },
    ],
    [],
  )

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const showToast = (type, message) => {
    setToast({ type, message })
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 2500)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (submitting) return
    setSubmitting(true)

    try {
      const resp = await fetch(`${API_BASE}/api/forms/quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await resp.json().catch(() => null)
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to submit.")
      }

      showToast("success", "Quote request submitted.")
      setFormData({ firstName: "", lastName: "", email: "", phone: "", location: "", service: "", message: "" })
      window.setTimeout(() => onSubmitted?.(), 900)
    } catch (err) {
      showToast("error", err?.message || "Failed to submit.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="rounded-2xl border border-[#1a2332]/15 shadow-[0_18px_60px_rgba(26,35,50,0.18)] overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(0,149,182,0.22), rgba(255,255,255,0.16))",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      <div className="p-8 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">First Name *</label>
              <input
                required
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter your first name"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Last Name *</label>
              <input
                required
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter your last name"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Your Email *</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Phone *</label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1a2332]">Location *</label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City / Area"
                className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Service *</label>
            <input type="hidden" name="service" value={formData.service} required />
            <Select value={formData.service} onValueChange={(value) => setFormData((p) => ({ ...p, service: value }))}>
              <SelectTrigger className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50 h-auto">
                <SelectValue placeholder="Select service" />
              </SelectTrigger>
              <SelectContent className="bg-[#E8E4DC] border border-[#1a2332]/20">
                {services
                  .filter((s) => s.value)
                  .map((s) => (
                    <SelectItem
                      key={s.value}
                      value={s.value}
                      className="text-[#1a2332] focus:bg-[#0095B6]/10 focus:text-[#1a2332]"
                    >
                      {s.label}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1a2332]">Problem Summary *</label>
            <textarea
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Where is the leakage? When did it start? Any previous repair work?"
              className="w-full px-4 py-3 rounded-xl bg-[#E8E4DC]/70 border border-[#1a2332]/20 text-[#1a2332] placeholder:text-[#1a2332]/50 focus:outline-none focus:ring-2 focus:ring-[#0095B6]/50 resize-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#c17a5c] text-white font-medium hover:bg-[#a86247] transition-colors shadow-[0_10px_24px_rgba(193,122,92,0.28)]"
            >
              Request Quote
            </button>
          </div>
        </form>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}

export function ContactModal({ open, onClose } = {}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.()
    }
    document.addEventListener("keydown", onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 overflow-y-auto no-scrollbar"
      role="dialog"
      aria-modal="true"
    >
      <button type="button" className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-5xl my-6">
        <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-[0_30px_120px_rgba(0,0,0,0.35)] max-h-[90vh]">
          <div className="absolute inset-0 bg-[#E8E4DC]/90" />
          <div className="relative p-6 md:p-10 overflow-y-auto max-h-[90vh] no-scrollbar">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-[#1a2332]/10 hover:bg-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-[#1a2332]" />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div className="space-y-10">
                <div>
                  <h2 className="text-5xl md:text-6xl font-light tracking-wide text-[#1a2332]">Contact Us</h2>
                  <p className="mt-4 text-[#1a2332]/70 leading-relaxed max-w-xl">
                    Tell us what you're facing — seepage, leakage, damp walls, or cracks — and we'll recommend the right waterproofing system for your site.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#1a2332]">Talk to our team today</h3>
                  <ol className="mt-4 space-y-2 text-[#1a2332]/75">
                    <li className="flex gap-3"><span className="font-medium">1.</span><span>Site visit & moisture assessment to identify root causes.</span></li>
                    <li className="flex gap-3"><span className="font-medium">2.</span><span>Solution plan with materials, timeline, and warranty options.</span></li>
                    <li className="flex gap-3"><span className="font-medium">3.</span><span>Transparent quotation tailored to your area and requirement.</span></li>
                  </ol>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#1a2332]">Find HACOTECH PROOFING</h3>
                  <div className="mt-4 space-y-4 text-[#1a2332]/80">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><MapPin className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">Chennai, Tamil Nadu</div><div className="text-sm">Service available across nearby cities on request</div></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><Phone className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">+91 98765 43210</div><div className="text-sm">Mon - Sat, 9:00 AM - 7:00 PM</div></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><Mail className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">info@hacotech.com</div><div className="text-sm">We reply within 24 hours</div></div>
                    </div>
                  </div>
                </div>
              </div>
              <ContactUsForm onSubmitted={onClose} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function QuoteModal({ open, onClose } = {}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.()
    }
    document.addEventListener("keydown", onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 overflow-y-auto no-scrollbar"
      role="dialog"
      aria-modal="true"
    >
      <button type="button" className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-5xl my-6">
        <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-[0_30px_120px_rgba(0,0,0,0.35)] max-h-[90vh]">
          <div className="absolute inset-0 bg-[#E8E4DC]/90" />
          <div className="relative p-6 md:p-10 overflow-y-auto max-h-[90vh] no-scrollbar">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-[#1a2332]/10 hover:bg-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-[#1a2332]" />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div className="space-y-10">
                <div>
                  <h2 className="text-5xl md:text-6xl font-light tracking-wide text-[#1a2332]">Get a Free Quote</h2>
                  <p className="mt-4 text-[#1a2332]/70 leading-relaxed max-w-xl">
                    Share your issue and site details — we’ll recommend the right waterproofing system and provide an estimate.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#1a2332]">What happens next</h3>
                  <ol className="mt-4 space-y-2 text-[#1a2332]/75">
                    <li className="flex gap-3"><span className="font-medium">1.</span><span>We review your details and call/WhatsApp you for quick clarification.</span></li>
                    <li className="flex gap-3"><span className="font-medium">2.</span><span>We suggest the right system (membrane/chemical/epoxy) based on your site condition.</span></li>
                    <li className="flex gap-3"><span className="font-medium">3.</span><span>You receive an estimated range and timeline. Final quote after inspection if needed.</span></li>
                  </ol>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#1a2332]">Need urgent help?</h3>
                  <div className="mt-4 space-y-4 text-[#1a2332]/80">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><Phone className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">+91 98765 43210</div><div className="text-sm">Mon - Sat, 9:00 AM - 7:00 PM</div></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><MapPin className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">Chennai, Tamil Nadu</div><div className="text-sm">Service available across nearby cities on request</div></div>
                    </div>
                  </div>
                </div>
              </div>
              <QuoteForm onSubmitted={onClose} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ConsultationModal({ open, onClose } = {}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.()
    }
    document.addEventListener("keydown", onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 overflow-y-auto no-scrollbar"
      role="dialog"
      aria-modal="true"
    >
      <button type="button" className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-5xl my-6">
        <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-[0_30px_120px_rgba(0,0,0,0.35)] max-h-[90vh]">
          <div className="absolute inset-0 bg-[#E8E4DC]/90" />
          <div className="relative p-6 md:p-10 overflow-y-auto max-h-[90vh] no-scrollbar">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-[#1a2332]/10 hover:bg-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-[#1a2332]" />
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div className="space-y-10">
                <div>
                  <h2 className="text-5xl md:text-6xl font-light tracking-wide text-[#1a2332]">Book a Consultation Call</h2>
                  <p className="mt-4 text-[#1a2332]/70 leading-relaxed max-w-xl">
                    Share your details and we’ll schedule a quick call to understand the issue and guide you to the right waterproofing solution.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#1a2332]">What happens next</h3>
                  <ol className="mt-4 space-y-2 text-[#1a2332]/75">
                    <li className="flex gap-3"><span className="font-medium">1.</span><span>We confirm your preferred time and contact method.</span></li>
                    <li className="flex gap-3"><span className="font-medium">2.</span><span>Quick call to understand seepage/leakage symptoms and history.</span></li>
                    <li className="flex gap-3"><span className="font-medium">3.</span><span>We recommend the right system and next steps (inspection if required).</span></li>
                  </ol>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#1a2332]">Need urgent help?</h3>
                  <div className="mt-4 space-y-4 text-[#1a2332]/80">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><Phone className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">+91 98765 43210</div><div className="text-sm">Mon - Sat, 9:00 AM - 7:00 PM</div></div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><MapPin className="w-5 h-5 text-[#c17a5c]" /></span>
                      <div><div className="font-medium text-[#1a2332]">Chennai, Tamil Nadu</div><div className="text-sm">Service available across nearby cities on request</div></div>
                    </div>
                  </div>
                </div>
              </div>
              <ConsultationForm onSubmitted={onClose} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative py-20 px-4 md:px-6 lg:px-8 bg-[#E8E4DC] pb-28 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#CFC6B5]" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-10">
            <div>
              <h2 className="text-5xl md:text-6xl font-light tracking-wide text-[#1a2332]">Contact Us</h2>
              <p className="mt-4 text-[#1a2332]/70 leading-relaxed max-w-xl">
                Tell us what you're facing — seepage, leakage, damp walls, or cracks — and we'll recommend the right waterproofing system for your site.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#1a2332]">Talk to our team today</h3>
              <ol className="mt-4 space-y-2 text-[#1a2332]/75">
                <li className="flex gap-3"><span className="font-medium">1.</span><span>Site visit & moisture assessment to identify root causes.</span></li>
                <li className="flex gap-3"><span className="font-medium">2.</span><span>Solution plan with materials, timeline, and warranty options.</span></li>
                <li className="flex gap-3"><span className="font-medium">3.</span><span>Transparent quotation tailored to your area and requirement.</span></li>
              </ol>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#1a2332]">Find HACOTECH PROOFING</h3>
              <div className="mt-4 space-y-4 text-[#1a2332]/80">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><MapPin className="w-5 h-5 text-[#c17a5c]" /></span>
                  <div><div className="font-medium text-[#1a2332]">Chennai, Tamil Nadu</div><div className="text-sm">Service available across nearby cities on request</div></div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><Phone className="w-5 h-5 text-[#c17a5c]" /></span>
                  <div><div className="font-medium text-[#1a2332]">+91 98765 43210</div><div className="text-sm">Mon - Sat, 9:00 AM - 7:00 PM</div></div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#c17a5c]/15 border border-[#c17a5c]/25 flex items-center justify-center"><Mail className="w-5 h-5 text-[#c17a5c]" /></span>
                  <div><div className="font-medium text-[#1a2332]">info@hacotech.com</div><div className="text-sm">We reply within 24 hours</div></div>
                </div>
              </div>
            </div>
          </div>
          <ContactUsForm />
        </div>
      </div>
    </section>
  )
}
