import { useState } from "react"

export function Hero() {
  const [expandedVideoSrc, setExpandedVideoSrc] = useState(null)

  const handleCtaClick = () => {
    window.dispatchEvent(new Event("open-consultation-modal"))
  }

  const openVideo = (src) => setExpandedVideoSrc(src)
  const closeVideo = () => setExpandedVideoSrc(null)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a2332]">
      <div className="absolute inset-0">
        <img
          src="/terrace-waterproofing-coating-protection.jpg"
          alt="Terrace waterproofing coating"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a2332]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-28 md:pt-44 md:pb-32 text-white">
        <div className="relative mb-16">
          <div className="hidden lg:block absolute z-20 lg:-left-28 lg:top-24 xl:-left-36 xl:top-28">
            <div className="relative w-44 xl:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/15">
              <video
                src="/video.mp4"
                className="w-full h-full object-cover"
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
              />
              <button
                type="button"
                onClick={() => openVideo("/video.mp4")}
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors"
                aria-label="Play video"
              >
                <span className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#1a2332] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          <div className="hidden lg:block absolute z-20 lg:-right-28 lg:bottom-10 xl:-right-36 xl:bottom-14">
            <div className="relative w-44 xl:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/15">
              <video
                src="/epoxy.mp4"
                className="w-full h-full object-cover"
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
              />
              <button
                type="button"
                onClick={() => openVideo("/epoxy.mp4")}
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors"
                aria-label="Play video"
              >
                <span className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#1a2332] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          <div className="text-center mx-auto max-w-4xl rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl px-6 py-10 md:px-10 md:py-14">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-5 py-2 mb-8">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center overflow-hidden">
                  <img src="/TCS.png" alt="TCS" className="w-full h-full object-contain p-1" />
                </div>
                <div className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center overflow-hidden">
                  <img src="/Tidel.jpg" alt="Tidel Park" className="w-full h-full object-contain p-1" />
                </div>
                <div className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center overflow-hidden">
                  <img src="/Rane.png" alt="Rane" className="w-full h-full object-contain p-1" />
                </div>
                <div className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center overflow-hidden">
                  <img src="/BMW-logo.png" alt="BMW" className="w-full h-full object-contain p-1" />
                </div>
              </div>
              <span className="text-sm font-medium">Trusted By Top Industries</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight text-balance tracking-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
              PROTECTING BUILDINGS,{" "}
              <span className="relative inline-block">
                PRESERVING VALUE
                <svg
                  className="absolute -right-12 top-0 w-10 h-10 text-[#c17a5c]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)]">
             High-performance waterproofing trusted by industries, homes, and professionals — engineered to protect, reinforce, and last.
            </p>

            {/* CTA Button */}
            <button
              type="button"
              onClick={handleCtaClick}
              className="inline-flex items-center gap-2 bg-[#c17a5c] text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-[#a0866f] transition-all group uppercase tracking-wide"
            >
              Book a free consultation call now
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

          <div className="mt-10 grid grid-cols-2 gap-4 max-w-md mx-auto lg:hidden">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/15">
              <img
                src="/hero3.jpg"
                alt="Project preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/15 relative">
              <video
                src="/epoxy.mp4"
                className="w-full h-full object-cover"
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button
                  type="button"
                  onClick={() => openVideo("/epoxy.mp4")}
                  className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center"
                  aria-label="Play video"
                >
                  <svg className="w-5 h-5 text-[#1a2332] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {expandedVideoSrc && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
            role="dialog"
            aria-modal="true"
            onClick={closeVideo}
          >
            <div
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeVideo}
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/90 text-[#1a2332] flex items-center justify-center"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <video
                src={expandedVideoSrc}
                className="w-full max-h-[80vh] bg-black"
                controls
                autoPlay
                playsInline
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Hero
