import { useState } from "react"

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const services = [
    {
      number: "01",
      title: "MEMBRANES WATER PROOFING",
      description:
        "Layered protection systems engineered to block moisture at the surface, creating a strong, continuous seal.Ideal for areas exposed to rain and pressure, delivering long-term defence with structural flexibility.",
      image: "/membrane.jpg",
      icon: "🧱",
    },
    {
      number: "02",
      title: "CHEMICAL WATER PROOFING",
      description:
        "Deep-penetrating formulations that bond with the surface to close gaps, cracks, and hidden leak paths.A seamless shield that adapts to any structure, enhancing durability from the inside out.",
      image: "/chemical.jpg",
      icon: "🧪",
    },
    {
      number: "03",
      title: "EPOXY FLOORING/COATING",
      description:
        "Smooth, seamless finishes that strengthen every step — resisting moisture, impact, and chemical wear. A perfect balance of performance and design, transforming floors into durable, resilient surfaces.",
      image: "/epoxy-7.jpg",
      icon: "🧴",
    },
    {
      number: "04",
      title: "PIPE WRAPPING/COATING",
      description: "Protective layers that hug the surface of pipelines, preventing corrosion, leakage, and environmental stress. A reliable wrap-and-seal system built to support flow, extend lifespan, and ensure consistent performance.",
      image: "/pipe-wrapping.jpeg",
      icon: "🧰",
    },
  ]

  return (
    <section id="services" className="relative bg-[#E8E4DC] py-24 px-6 md:px-12 lg:px-24 pb-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-28 bg-[#CFC6B5]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light mb-6 text-balance">Our Services</h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Explore our range of tailored waterproofing services designed to meet you where your project stands — from prevention to full restoration.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative bg-white/10 backdrop-blur-2xl rounded-2xl p-8 lg:p-10 transition-all duration-500 hover:bg-white/25 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border-2 border-white/20 hover:border-white/50"
            >
              {/* Number Badge */}
              <div className="absolute top-8 right-8 text-6xl font-light text-gray-300 group-hover:text-gray-400 transition-colors duration-500">
                {service.number}
              </div>

              {/* Icon */}
              <div className="text-5xl mb-6 transform transition-transform duration-500 group-hover:scale-110">
                {service.icon}
              </div>

              {/* Service Image */}
              <div className="relative mb-6 overflow-hidden rounded-xl border border-white/20 bg-white/10">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-44 lg:h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/10" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-3xl lg:text-4xl font-light mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-700 text-base lg:text-lg leading-relaxed mb-6">{service.description}</p>

              {/* Learn More Link */}
              <div
                className={`flex items-center gap-2 text-gray-900 font-medium transition-all duration-500 ${
                  hoveredIndex === index ? "translate-x-2" : ""
                }`}
              >
                <span>Learn more</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>

            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <p className="text-lg text-gray-700 mb-6">And that’s just the beginning — we offer many more specialised waterproofing solutions.</p>
          <a href="#/services" className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:scale-105">
            Explore Other Services
          </a>
        </div>
      </div>
    </section>
  )
}
