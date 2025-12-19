export function FeaturedProjects({ variant } = {}) {
  const projects = [
    {
      category: "Industrial Epoxy",
      title: "BMW Facility Epoxy Flooring",
      description: "Heavy-duty epoxy flooring system designed for high-traffic industrial zones with improved abrasion and chemical resistance.",
      image: "/BMW-epoxy.jpg",
      date: "Completed: Mar 2025",
      duration: "Warranty: 5 years",
    },
    {
      category: "Membrane Waterproofing",
      title: "Tidel Park Roof Membrane",
      description: "Multi-layer membrane waterproofing to prevent leakage and seepage on exposed roof areas under heavy rainfall and heat cycles.",
      image: "/membrane-tidel.jpg",
      date: "Completed: Jun 2025",
      duration: "Warranty: 7 years",
    },
    {
      category: "Chemical Waterproofing",
      title: "Rane Plant Leakage Treatment",
      description: "Targeted chemical injection and coating treatment to seal cracks, stop dampness, and protect walls from recurring moisture.",
      image: "/chemical-rane.png",
      date: "Completed: Sep 2025",
      duration: "Warranty: 3 years",
    },
  ]

  const isPage = variant === "page"

  return (
    <section
      id={isPage ? undefined : "projects"}
      className="relative py-16 px-6 md:px-12 lg:px-24 bg-[#E8E4DC] pb-28 overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#CFC6B5]" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-5xl md:text-6xl font-light tracking-wide">Projects</h2>
          {!isPage && (
            <a
              href="#/projects"
              className="text-[#c4956f] hover:text-[#a67c52] transition-colors duration-300 text-sm font-medium"
            >
              View All
            </a>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 ease-out group backdrop-blur-lg bg-white/20 border border-white/30 hover:border-white/50 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.15))',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.5)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2))';
                e.currentTarget.style.backdropFilter = 'blur(20px)';
                e.currentTarget.style.WebkitBackdropFilter = 'blur(20px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.15))';
                e.currentTarget.style.backdropFilter = 'blur(16px)';
                e.currentTarget.style.WebkitBackdropFilter = 'blur(16px)';
              }}
            >
              {/* Category Badge */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-4 left-4 bg-[#c4956f]/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-medium shadow-lg transition-all duration-300 group-hover:bg-[#c4956f] group-hover:scale-105">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 bg-white/50 backdrop-blur-md transition-all duration-300 group-hover:bg-white/60">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#c4956f] transition-all duration-300 group-hover:translate-x-1">
                  {project.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed mb-6 transition-colors duration-300 group-hover:text-gray-800">{project.description}</p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 mb-6 text-xs text-gray-600 transition-all duration-300 group-hover:text-gray-700">
                  <div className="flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-1">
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
                  <div className="flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-1">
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

                {/* Read More Button */}
                <button className="w-full py-3 border-2 border-[#c4956f] text-[#c4956f] rounded-full font-medium text-sm hover:bg-[#c4956f] hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300 backdrop-blur-md bg-white/60">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
