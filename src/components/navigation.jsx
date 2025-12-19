import { useEffect, useState } from "react"
import { ConsultationModal, ContactModal, QuoteModal } from "./sections/contact"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)
  const [activeItem, setActiveItem] = useState("Home")

  useEffect(() => {
    const getActiveFromHash = () => {
      const hash = window.location.hash || "#/"
      if (hash.startsWith("#/projects")) return "Projects"
      if (hash.startsWith("#/about")) return "About Us"
      if (hash.startsWith("#/services")) return "Services"
      if (hash.startsWith("#/gallery")) return "Gallery"
      return "Home"
    }

    const sync = () => setActiveItem(getActiveFromHash())
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  useEffect(() => {
    const onOpen = () => setIsContactOpen(true)
    window.addEventListener("open-contact-modal", onOpen)
    return () => window.removeEventListener("open-contact-modal", onOpen)
  }, [])

  useEffect(() => {
    const onOpen = () => setIsQuoteOpen(true)
    window.addEventListener("open-quote-modal", onOpen)
    return () => window.removeEventListener("open-quote-modal", onOpen)
  }, [])

  useEffect(() => {
    const onOpen = () => setIsConsultationOpen(true)
    window.addEventListener("open-consultation-modal", onOpen)
    return () => window.removeEventListener("open-consultation-modal", onOpen)
  }, [])

  const handleNav = (item) => {
    setIsOpen(false)
    setActiveItem(item)

    if (item === "Projects") {
      window.location.hash = "#/projects"
      return
    }

    if (item === "About Us") {
      window.location.hash = "#/about"
      return
    }

    if (item === "Services") {
      window.location.hash = "#/services"
      return
    }

    if (item === "Gallery") {
      window.location.hash = "#/gallery"
      return
    }

    const sectionIdByItem = {
      Home: null,
    }

    window.location.hash = "#/"

    const sectionId = sectionIdByItem[item]
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    window.setTimeout(() => {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 0)
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a2332] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center">
          {/* Logo */}
          <a href="#/" className="flex items-center gap-1 group">
            <img
              src="/logo.png"
              alt="Hacotech Proofing"
              className="w-12 h-12 md:w-14 md:h-14 object-contain transition-transform group-hover:scale-110"
            />
            <span className="text-2xl font-bold text-white">HACOTECH PROOFING</span>
          </a>

          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            {[
              { label: "Home" },
              { label: "About Us" },
              { label: "Services" },
              { label: "Projects" },
              { label: "Gallery" },
            ].map(({ label }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNav(label)}
                className={`relative px-2 py-1 rounded-md transition-all duration-300 text-sm uppercase tracking-wider after:content-[''] after:absolute after:left-2 after:right-2 after:-bottom-1 after:h-[2px] after:bg-[#c17a5c] after:origin-left after:transition-transform after:duration-300 ${
                  activeItem === label
                    ? "text-white bg-white/5 after:scale-x-100"
                    : "text-white/80 hover:text-white hover:bg-white/5 after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4 ml-auto">
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="px-6 py-2.5 bg-white text-[#1a2332] rounded-full hover:bg-[#c17a5c] hover:text-white transition-all text-sm uppercase tracking-wider font-medium"
            >
              Contact Us
            </button>

            <a
              href="#/admin/login"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all"
              aria-label="Admin login"
              title="Admin"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12a4 4 0 100-8 4 4 0 000 8zm6 8a6 6 0 10-12 0" />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2" aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            {[
              { label: "Home" },
              { label: "About Us" },
              { label: "Services" },
              { label: "Projects" },
              { label: "Gallery" },
            ].map(({ label }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNav(label)}
                className={`block text-left w-full rounded-md px-3 py-2 transition-all ${
                  activeItem === label
                    ? "text-white bg-white/10"
                    : "text-white hover:text-[#c17a5c] hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="block text-left w-full text-white hover:text-[#c17a5c] hover:bg-white/5 rounded-md px-3 py-2 transition-all"
              onClick={() => {
                setIsOpen(false)
                setIsContactOpen(true)
              }}
            >
              Contact Us
            </button>
            <a
              href="#/admin/login"
              className="block text-white hover:text-[#c17a5c] hover:bg-white/5 rounded-md px-3 py-2 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Admin Login
            </a>
          </div>
        )}
        </div>
      </nav>

      <ContactModal open={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <QuoteModal open={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
      <ConsultationModal open={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </>
  )
}
