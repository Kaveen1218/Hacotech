import { Footer } from "../components/sections/footer"

export default function AboutPage() {
  return (
    <>
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center bg-[#e8e4dc]">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-[#c17a5c] to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-[#2a2a2a] mb-6 text-balance">About us</h1>
            <p className="text-xl text-[#2a2a2a]/70 leading-relaxed max-w-2xl mx-auto">
              Learn about HACOTECH PROOFING — our approach to diagnosing leakage, selecting the right system, and delivering long-lasting waterproofing and protection.
            </p>
          </div>
        </section>

        {/* Main About Section - Reusing the existing component design */}
        <section className="relative bg-[#E8E4DC] py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
          <div className="absolute bottom-0 left-0 w-full h-28 bg-[#CFC6B5]" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-2">
                <div className="relative w-40 max-w-full aspect-square rounded-2xl overflow-hidden border border-white/60 bg-white/30 backdrop-blur-xl shadow-2xl">
                  <img src="/aboutus1.jpg" alt="Waterproofing service inspection" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-white/10 pointer-events-none" />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-8 rounded-3xl border border-white/60 bg-white/35 backdrop-blur-xl shadow-2xl px-6 py-10 md:px-10 md:py-12">
                <h2 className="text-3xl md:text-4xl font-light leading-snug text-[#2D2D2D] max-w-xl">
                  <span className="font-semibold">Hacotech Proofing Pvt Ltd.</span> protects buildings from leakage, seepage, and structural dampness with proven systems and responsible execution.
                </h2>

                <div className="space-y-4 text-[#5B5B5B] leading-relaxed text-sm md:text-base max-w-xl">
                  <p>
                    Since 1991, we’ve supported homes, industries, and institutions across Chennai and nearby cities with waterproofing, coatings, and rehabilitation work. We focus on correct diagnosis first — because long-lasting results depend on understanding the root cause.
                  </p>

                  <p>
                    From membrane and chemical waterproofing to epoxy flooring, pipe protection, and pressure grouting, our work is planned around surface preparation, correct material selection, and proper curing time — not shortcuts.
                  </p>

                  <p>
                    Every site is different. We tailor the system based on exposure (sun/rain), usage, substrate condition, and leakage path — then execute with safety, quality checks, and warranty-backed delivery.
                  </p>

                  <p className="font-medium text-[#2D2D2D]">
                    Our promise is simple: transparent recommendations, durable materials, and workmanship you can trust.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-end gap-10 lg:gap-16">
                

                <div className="w-full max-w-sm lg:mt-20 lg:translate-y-10">
                  <div className="relative bg-white/30 backdrop-blur-xl border border-white/60 shadow-2xl aspect-[4/3] rounded-2xl overflow-hidden ml-auto">
                    <img src="/aboutus.jpg" alt="Waterproofing application on building surface" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-white/10 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] text-center mb-16">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-[#c17a5c]/10 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#c17a5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#2a2a2a]">Integrity</h3>
                <p className="text-[#2a2a2a]/70 leading-relaxed">
                  Clear diagnosis, honest recommendations, and transparent pricing — because waterproofing only works when expectations are realistic.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-[#c17a5c]/10 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#c17a5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#2a2a2a]">Quality Execution</h3>
                <p className="text-[#2a2a2a]/70 leading-relaxed">
                  Proper surface preparation, right material selection, and curing discipline — the difference between a patch job and a lasting solution.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-[#c17a5c]/10 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#c17a5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#2a2a2a]">Long-term Protection</h3>
                <p className="text-[#2a2a2a]/70 leading-relaxed">
                  We design solutions for monsoon cycles, UV exposure, and daily usage — with warranty options and support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Team Section */}
        <section className="bg-[#e8e4dc] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] text-center mb-4">Meet Our Team</h2>
            <p className="text-center text-[#2a2a2a]/70 mb-16 max-w-2xl mx-auto">
              A hands-on team of supervisors and technicians focused on quality checks, safety, and on-time delivery.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group">
                <div className="aspect-[3/4] bg-[#c8bdb0] rounded-lg overflow-hidden mb-4">
                  <img
                    src="/IMG-20251121-WA0010.jpg"
                    alt="Site supervisor"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold text-[#2a2a2a] mb-1">Project Supervisor</h3>
                <p className="text-[#c17a5c] mb-2">Execution & quality checks</p>
                <p className="text-sm text-[#2a2a2a]/70">
                  Coordinates surface preparation, application stages, and on-site checklists to ensure durable results.
                </p>
              </div>

              <div className="group">
                <div className="aspect-[3/4] bg-[#c8bdb0] rounded-lg overflow-hidden mb-4">
                  <img
                    src="/membrane.jpg"
                    alt="Waterproofing engineer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold text-[#2a2a2a] mb-1">Waterproofing Engineer</h3>
                <p className="text-[#c17a5c] mb-2">System selection & planning</p>
                <p className="text-sm text-[#2a2a2a]/70">
                  Evaluates leakage paths and recommends membrane/chemical/epoxy systems based on site conditions.
                </p>
              </div>

              <div className="group">
                <div className="aspect-[3/4] bg-[#c8bdb0] rounded-lg overflow-hidden mb-4">
                  <img
                    src="/chemical.jpg"
                    alt="Application specialist"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold text-[#2a2a2a] mb-1">Application Specialist</h3>
                <p className="text-[#c17a5c] mb-2">Chemical treatment & grouting</p>
                <p className="text-sm text-[#2a2a2a]/70">
                  Handles injection, grouting, and protective coatings with correct mixing ratios and curing discipline.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#c17a5c] py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Need help with leakage or dampness?</h2>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Get a quick recommendation and estimate based on your site condition. Final quotation after inspection if needed.
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-2 bg-white text-[#2a2a2a] px-8 py-4 rounded-full text-lg font-medium hover:bg-[#e8e4dc] transition-all"
              onClick={() => window.dispatchEvent(new Event("open-quote-modal"))}
            >
              Get a Free Quote
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
