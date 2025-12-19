import { Footer } from "../components/sections/footer"

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      category: "Terrace Waterproofing",
      title: "Residential Terrace Leakage Fix",
      description:
        "Surface preparation, crack filling, and protective waterproof coating applied to prevent seepage and improve heat resistance.",
      date: "Completed: 2025",
      duration: "Warranty: 5 years",
      image: "/terrace-waterproofing-coating-protection.jpg",
    },
    {
      id: 2,
      category: "Membrane Waterproofing",
      title: "Commercial Roof Membrane System",
      description:
        "Multi-layer membrane installation for exposed roof areas to protect against ponding water, monsoon rains, and UV aging.",
      date: "Completed: 2025",
      duration: "Warranty: 7 years",
      image: "/membrane.jpg",
    },
    {
      id: 3,
      category: "Chemical Waterproofing",
      title: "Wall Dampness Treatment",
      description:
        "Chemical waterproofing treatment to seal micro-cracks, reduce damp patches, and protect internal walls from recurring moisture.",
      date: "Completed: 2025",
      duration: "Warranty: 3 years",
      image: "/chemical.jpg",
    },
    {
      id: 4,
      category: "Epoxy Flooring",
      title: "Industrial Epoxy Floor Coating",
      description:
        "Epoxy flooring for high-impact work zones with a smooth, seamless finish that resists chemicals and abrasion.",
      date: "Completed: 2025",
      duration: "Warranty: 5 years",
      image: "/epoxy-7.jpg",
    },
    {
      id: 5,
      category: "Pipe Wrapping",
      title: "Pipeline Wrapping & Protection",
      description:
        "Protective wrapping/coating for pipelines to prevent corrosion, leakage, and environmental damage in utility areas.",
      date: "Completed: 2025",
      duration: "Warranty: 2 years",
      image: "/pipe-wrapping.jpeg",
    },
    {
      id: 6,
      category: "Repair & Grouting",
      title: "Crack Repair & Grouting",
      description:
        "Crack identification, sealing, and grouting to stop active leakage paths and strengthen structural joints.",
      date: "Completed: 2025",
      duration: "Warranty: 2 years",
      image: "/grouting.jpeg",
    },
  ]

  return (
    <>
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center bg-[#e8e4dc]">
          <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-[#2a2a2a] mb-6 text-balance">Projects</h1>
            <p className="text-xl text-[#2a2a2a]/70 leading-relaxed max-w-2xl mx-auto">
              Real waterproofing work across residential, commercial, and industrial sites - focused on long-lasting protection against leakage, seepage, and dampness.
            </p>
          </div>
          <div className="absolute top-6 right-6">
            <a
              href="#view-all"
              className="inline-flex items-center gap-2 text-[#c17a5c] font-medium hover:gap-3 transition-all"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#e8e4dc] hover:shadow-xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e4dc]">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-1.5 bg-[#c17a5c] text-white text-sm font-medium rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#2a2a2a] mb-3 group-hover:text-[#c17a5c] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#2a2a2a]/70 text-sm mb-4 leading-relaxed">{project.description}</p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-[#2a2a2a]/60">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>{project.duration}</span>
                      </div>
                    </div>

                    {/* Learn More Button */}
                    <a
                      href={`#project-${project.id}`}
                      className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#2a2a2a] text-[#2a2a2a] rounded-full text-sm font-medium hover:bg-[#c17a5c] hover:text-white hover:border-[#c17a5c] transition-all group"
                    >
                      Learn More
                      <svg
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Project */}
        <section className="bg-[#e8e4dc] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <span className="inline-block px-4 py-1.5 bg-[#c17a5c] text-white text-sm font-medium rounded-full mb-4">
                  Featured Project
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] mb-6">Tidel Park Roof Membrane Waterproofing</h2>
                <p className="text-[#2a2a2a]/80 mb-6 leading-relaxed">
                  A large-area membrane waterproofing project executed with strict surface prep, detailing at joints/drains, and layered protection to reduce leakage risk in high-rain seasons.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-6 h-6 text-[#c17a5c] mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-[#2a2a2a]">Proper Surface Preparation</h4>
                      <p className="text-sm text-[#2a2a2a]/70">Cleaning, crack repair, and priming for strong membrane bonding</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-6 h-6 text-[#c17a5c] mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-[#2a2a2a]">Detailing at Joints & Drains</h4>
                      <p className="text-sm text-[#2a2a2a]/70">Extra reinforcement at vulnerable points to prevent seepage</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-6 h-6 text-[#c17a5c] mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-[#2a2a2a]">Leakage Testing & Handover</h4>
                      <p className="text-sm text-[#2a2a2a]/70">Post-application testing and maintenance guidance</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href="#/services"
                    className="inline-flex items-center gap-2 bg-[#c17a5c] text-white px-6 py-3 rounded-full font-medium hover:bg-[#2a2a2a] transition-all"
                  >
                    View Services
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                  <span className="text-[#2a2a2a]/60 text-sm">Warranty-backed execution</span>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-[4/3] bg-[#c8bdb0] rounded-2xl overflow-hidden">
                  <img
                    src="/membrane-tidel.jpg"
                    alt="Membrane Waterproofing Project"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] text-center mb-16">Our Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-[#c17a5c] mb-2">100+</div>
                <p className="text-[#2a2a2a]/70">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#c17a5c] mb-2">10+</div>
                <p className="text-[#2a2a2a]/70">Service Categories</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#c17a5c] mb-2">5+</div>
                <p className="text-[#2a2a2a]/70">Cities Served</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#c17a5c] mb-2">1-5</div>
                <p className="text-[#2a2a2a]/70">Years Warranty Options</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#c17a5c] py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Need Waterproofing?</h2>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Book a site inspection and get the right solution for your terrace, roof, basement, walls, tanks, or industrial flooring.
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
