export default function AboutUs() {
  return (
    <section className="relative bg-[#E8E4DC] py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-28 bg-[#CFC6B5]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-2">
            <div className="relative w-40 max-w-full aspect-square rounded-2xl overflow-hidden border border-white/60 bg-white/30 backdrop-blur-xl shadow-2xl">
              <img
                src="/aboutus1.jpg"
                alt="Woman in yoga pose"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-white/10 pointer-events-none" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8 rounded-3xl border border-white/60 bg-white/35 backdrop-blur-xl shadow-2xl px-6 py-10 md:px-10 md:py-12">
            <h2 className="text-3xl md:text-4xl font-light leading-snug text-[#2D2D2D] max-w-xl">
              <span className="font-semibold">Hacotech Proofing Pvt Ltd.</span> is more than a business — it is a
              commitment to trust, protection, and longevity.
            </h2>

            <div className="space-y-4 text-[#5B5B5B] leading-relaxed text-sm md:text-base max-w-xl">
              <p>
                Since 1991, we have stood at the heart of Chennai, Tamil Nadu, working closely with clients to
                strengthen the spaces they build and live in. Over the decades, we have grown not just in capability,
                but in purpose — to safeguard structures, preserve investments, and protect memories built within
                walls.
              </p>

              <p>
                We work with leading-edge waterproofing solutions and structural rehabilitation services, ensuring that
                homes, industries, and institutions remain strong against time, weather, and wear. Our products are
                valued for their reliability, and our services are rooted in precision, responsibility, and lasting
                impact.
              </p>

              <p>
                Every project we undertake — from acid-proof tile laying to structural repair and chemical waterproofing
                — is driven by the same intention: to create spaces that endure. For families. For businesses. For
                communities.
              </p>

              <p className="font-medium text-[#2D2D2D]">
                Because we believe that when a structure is secure, life inside it becomes stronger, safer, and more
                confident. And that is what we stand for — yesterday, today, and far into the future.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-end gap-10 lg:gap-16">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-[#2D2D2D] text-right">About us</h1>

            <div className="w-full max-w-sm lg:mt-20 lg:translate-y-10">
              <div className="relative bg-white/30 backdrop-blur-xl border border-white/60 shadow-2xl aspect-[4/3] rounded-2xl overflow-hidden ml-auto">
                <img
                  src="/aboutus.jpg"
                  alt="Wellness props and candles"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-white/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
