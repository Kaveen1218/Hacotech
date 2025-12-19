import { Footer } from "../components/sections/footer"
import { useEffect, useState } from "react"

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      number: "01",
      title: "MEMBRANES BASED WATER PROOFING",
      description:
        "Membrane systems that create a tough, continuous waterproof layer for roofs, terraces, podiums, and wet areas.",
      highlights: ["Roof & terrace membranes", "Seamless leak barrier", "Long-lasting protection"],
      image: "/membrane.jpg",
      cost: "Starts from ₹180/sq.ft (site dependent)",
      duration: "Typical duration: 3–7 days",
      icon: "🧱",
    },
    {
      number: "02",
      title: "CHEMICAL BASED WATER PROOFING",
      description:
        "Chemical treatments designed to penetrate, seal, and protect concrete and masonry against water ingress and dampness.",
      highlights: ["Crack & leakage sealing", "Dampness control", "Durability enhancement"],
      image: "/chemical.jpg",
      cost: "Starts from ₹120/sq.ft (site dependent)",
      duration: "Typical duration: 2–5 days",
      icon: "🧪",
    },
    {
      number: "03",
      title: "EPOXY FLOORING / EPOXY COATING",
      description:
        "High-performance epoxy systems for floors and surfaces—resistant to abrasion, chemicals, and heavy wear.",
      highlights: ["Industrial-grade finish", "Chemical resistance", "Easy maintenance"],
      image: "/epoxy-7.jpg",
      cost: "Starts from ₹220/sq.ft (site dependent)",
      duration: "Typical duration: 3–10 days (incl. curing)",
      icon: "🧴",
    },
    {
      number: "04",
      title: "PIPE WRAPPING / COATING",
      description:
        "Protective wrapping and coating solutions for pipelines to prevent corrosion, leakage, and environmental damage.",
      highlights: ["Anti-corrosion protection", "Leak prevention", "Extended service life"],
      image: "/pipe-wrapping.jpeg",
      cost: "Starts from ₹450/meter (site dependent)",
      duration: "Typical duration: 1–4 days",
      icon: "🧰",
    },
    {
      number: "05",
      title: "HEAT PROOF COATING WORK",
      description:
        "Reflective and insulating coatings that reduce heat gain and improve indoor comfort—ideal for roofs and terraces.",
      highlights: ["Lower surface temperature", "Energy-saving benefit", "Weather-resistant coating"],
      image: "/heat-coating.jpg",
      cost: "Starts from ₹95/sq.ft (site dependent)",
      duration: "Typical duration: 1–3 days",
      icon: "🌡️",
    },
    {
      number: "06",
      title: "ACID PROOF TILE LAYING WORK",
      description:
        "Acid-resistant tile and lining systems for industrial zones where chemical exposure demands maximum protection.",
      highlights: ["Industrial chemical zones", "Acid-resistant materials", "Robust installation"],
      image: "/Acid.webp",
      cost: "Starts from ₹650/sq.ft (site dependent)",
      duration: "Typical duration: 4–12 days",
      icon: "🧱",
    },
    {
      number: "07",
      title: "UNDER DUCT INSULATION",
      description:
        "Thermal insulation solutions for ducts that improve HVAC efficiency and reduce condensation and energy loss.",
      highlights: ["Condensation control", "Improved efficiency", "Clean finishing"],
      image: "/under.jpg",
      cost: "Starts from ₹300/meter (site dependent)",
      duration: "Typical duration: 2–6 days",
      icon: "🌀",
    },
    {
      number: "08",
      title: "MASTIC FLOORING",
      description:
        "Heavy-duty flooring systems designed for industrial environments—built to withstand impact and continuous traffic.",
      highlights: ["High impact strength", "Industrial durability", "Long service life"],
      image: "/mastic.jpg",
      cost: "Starts from ₹280/sq.ft (site dependent)",
      duration: "Typical duration: 3–8 days",
      icon: "🧱",
    },
    {
      number: "09",
      title: "PRESSURE GROUTING / EPOXY GROUTING",
      description:
        "Injection and grouting solutions for sealing cracks, voids, and leak paths—strengthening structures from within.",
      highlights: ["Leak path sealing", "Void filling", "Structural strengthening"],
      image: "/grouting.jpeg",
      cost: "Starts from ₹900/point (site dependent)",
      duration: "Typical duration: 1–3 days",
      icon: "🧯",
    },
    {
      number: "10",
      title: "STRUCTURAL REPAIRING / REHABILITATION WORK",
      description:
        "End-to-end repair and rehabilitation for damaged concrete and structures—restoring integrity, safety, and longevity.",
      highlights: ["Concrete repair systems", "Rehabilitation solutions", "Site assessment support"],
      image: "/IMG-20251121-WA0010.jpg",
      cost: "Quotation after site inspection",
      duration: "Typical duration: 7–30 days",
      icon: "🏗️",
    },
  ]

  useEffect(() => {
    if (!selectedService) return

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedService(null)
    }

    document.addEventListener("keydown", onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [selectedService])

  return (
    <>
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-[#e8e4dc] to-[#c8bdb0]">
          <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-[#2a2a2a] mb-6 text-balance">Our Services</h1>
            <p className="text-xl text-[#2a2a2a]/70 leading-relaxed max-w-2xl mx-auto">
              Explore our complete range of waterproofing, coating, insulation, and structural repair solutions for
              residential, commercial, and industrial projects.
            </p>
          </div>
        </section>

        {/* Services Grid - Enhanced version of homepage component */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service) => (
                <div
                  key={service.number}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedService(service)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setSelectedService(service)
                  }}
                  className="group bg-[#f8f7f5] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-transparent hover:border-[#c17a5c]/20"
                >
                  <div className="flex items-start justify-between mb-6">
                    <span className="px-4 py-1.5 bg-[#c17a5c] text-white text-sm font-medium rounded-full">
                      {service.number}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-[#c17a5c]/10 flex items-center justify-center group-hover:bg-[#c17a5c] transition-colors">
                      <span className="text-xl text-[#c17a5c] group-hover:text-white transition-colors">
                        {service.icon}
                      </span>
                    </div>
                  </div>
                  <div className="relative mb-6 overflow-hidden rounded-xl bg-[#e8e4dc]">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2a2a2a] mb-3">{service.title}</h3>
                  <p className="text-[#2a2a2a]/70 mb-6 leading-relaxed">{service.description}</p>
                  <div className="space-y-3 mb-0">
                    {service.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-2 text-sm text-[#2a2a2a]/70">
                        <svg className="w-4 h-4 text-[#c17a5c]" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="bg-[#e8e4dc] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] text-center mb-4">How We Work</h2>
            <p className="text-center text-[#2a2a2a]/70 mb-16 max-w-2xl mx-auto">
              A clear, professional workflow to identify the root cause, execute the right system, and deliver lasting
              protection.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold text-[#2a2a2a] mb-2">Site Inspection</h3>
                <div className="mb-6">
                  <span className="text-base text-[#2a2a2a]/70">Assessment & diagnosis before execution</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Identify leakage points and moisture source</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Recommend the right system for the surface</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Share a clear scope and estimation</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
                  className="block w-full text-center px-6 py-3 border-2 border-[#2a2a2a] text-[#2a2a2a] rounded-full font-medium hover:bg-[#2a2a2a] hover:text-white transition-all"
                >
                  Contact Us
                </button>
              </div>

              <div className="bg-[#c17a5c] rounded-2xl p-8 hover:shadow-xl transition-shadow relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#2a2a2a] text-white text-sm font-medium rounded-full">
                  Recommended
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Execution & Quality</h3>
                <div className="mb-6">
                  <span className="text-base text-white/90">Clean workmanship with proper curing & testing</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-white/90 text-sm">Surface preparation and crack treatment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-white/90 text-sm">System application as per specification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-white/90 text-sm">Water ponding / performance checks (where applicable)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-white/90 text-sm">Final handover and after-worksite cleanup</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("open-quote-modal"))}
                  className="block w-full text-center px-6 py-3 bg-white text-[#c17a5c] rounded-full font-medium hover:bg-[#2a2a2a] hover:text-white transition-all"
                >
                  Request a Quote
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold text-[#2a2a2a] mb-2">Support & Maintenance</h3>
                <div className="mb-6">
                  <span className="text-base text-[#2a2a2a]/70">Guidance after completion for long-term life</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Do’s and don’ts after waterproofing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Periodic inspection suggestions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Minor repair recommendations if required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-[#c17a5c] mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-[#2a2a2a]/70 text-sm">Support for repeat projects</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
                  className="block w-full text-center px-6 py-3 border-2 border-[#2a2a2a] text-[#2a2a2a] rounded-full font-medium hover:bg-[#2a2a2a] hover:text-white transition-all"
                >
                  Talk to Our Team
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] mb-6">Need Help Choosing the Right Service?</h2>
            <p className="text-[#2a2a2a]/70 text-lg mb-8 leading-relaxed">
              Share your site details and we’ll recommend the best system based on surface condition, usage, and exposure.
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-consultation-modal"))}
              className="inline-flex items-center gap-2 bg-[#c17a5c] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#2a2a2a] transition-all group"
            >
              Get a Free Consultation
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>
      </main>

      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedService(null)}
            aria-label="Close service details"
          />
          <div className="relative w-full max-w-4xl my-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-[0_30px_120px_rgba(0,0,0,0.35)] max-h-[90vh]">
              <div className="absolute inset-0 bg-[#E8E4DC]/95" />
              <div className="relative p-6 md:p-10 overflow-y-auto max-h-[90vh]">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="absolute right-4 top-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 border border-[#1a2332]/10 hover:bg-white transition-colors"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5 text-[#1a2332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                  <div>
                    <div className="relative overflow-hidden rounded-2xl bg-[#c8bdb0]">
                      <img
                        src={selectedService.image || "/placeholder.svg"}
                        alt={selectedService.title}
                        className="w-full h-64 lg:h-80 object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 bg-[#c17a5c] text-white text-sm font-medium rounded-full">
                          {selectedService.number}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white/60 border border-[#1a2332]/10 p-4">
                        <div className="text-sm text-[#2a2a2a]/60">Estimated Cost</div>
                        <div className="mt-1 font-semibold text-[#2a2a2a]">{selectedService.cost}</div>
                      </div>
                      <div className="rounded-2xl bg-white/60 border border-[#1a2332]/10 p-4">
                        <div className="text-sm text-[#2a2a2a]/60">Duration</div>
                        <div className="mt-1 font-semibold text-[#2a2a2a]">{selectedService.duration}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2a2a2a]">{selectedService.title}</h2>
                        <p className="mt-3 text-[#2a2a2a]/75 leading-relaxed">{selectedService.description}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#c17a5c]/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl text-[#c17a5c]">{selectedService.icon}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-[#2a2a2a] mb-3">What’s included</h3>
                      <div className="space-y-3">
                        {selectedService.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-2 text-sm text-[#2a2a2a]/70">
                            <svg className="w-4 h-4 text-[#c17a5c]" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 bg-[#c17a5c] text-white px-6 py-3 rounded-full font-medium hover:bg-[#2a2a2a] transition-all"
                        onClick={() => {
                          setSelectedService(null)
                          window.dispatchEvent(new Event("open-quote-modal"))
                        }}
                      >
                        Get Quote
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 bg-white/70 border border-[#2a2a2a]/20 text-[#2a2a2a] px-6 py-3 rounded-full font-medium hover:bg-white transition-all"
                        onClick={() => setSelectedService(null)}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
