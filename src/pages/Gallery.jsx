"use client"

import { Footer } from "../components/sections/footer"
import { useEffect, useMemo, useState } from "react"
import { API_BASE } from "../config/api.js"

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const DEFAULT_VISIBLE = 10
  const [visibleCount, setVisibleCount] = useState(DEFAULT_VISIBLE)

  const [uploadedImages, setUploadedImages] = useState([])

  const categories = ["All", "Membrane", "Epoxy", "Chemical", "Rehabilitation"]

  const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]

  const membraneFiles = ["membrane-1.jpg", "membrane-tidel.jpg", "membrane.jpg"]
  const epoxyFiles = [
    "epoxy-1.jpg",
    "epoxy-2.jpg",
    "epoxy-3.jpg",
    "epoxy-4.jpg",
    "epoxy-5.jpg",
    "epoxy-6.jpg",
    "epoxy-7.jpg",
    "epoxy-8.jpg",
    "epoxy-9.jpg",
    "epoxy-10.jpg",
    "epoxy-11.jpg",
    "epoxy-12.jpg",
    "epoxy-13.jpg",
    "epoxy-14.jpg",
    "epoxy-15.jpg",
    "epoxy16.jpg",
    "epoxy-17.jpg",
    "epoxy-18.jpg",
    "epoxy-19.jpg",
    "epoxy-20.jpg",
    "epoxy-21.jpg",
    "epoxy-22.jpg",
    "epoxy-23.jpg",
    "epoxy-24.jpg",
    "epoxy-25.jpg",
    "epoxy-26.jpg",
    "epoxy-27.jpg",
    "epoxy-28.jpg",
    "epoxy-29.jpg",
    "epoxy-30.jpg",
    "epoxy-31.jpg",
    "epoxy-32.jpg",
    "epoxy-33.jpg",
    "epoxy-34.jpg",
  ]
  const chemicalFiles = [
    "chemical-5.jpg",
    "chemical-rane.png",
    "chemical-rane1.jpg",
    "chemical-rane3.jpg",
    "chemical-rane4.jpg",
    "chemical.jpg",
    "chemical6.jpg",
    "chemical7.jpg",
  ]
  const rehabFiles = ["Rehab1.jpg", "Rehab2.jpg", "Rehab3.jpg"]

  const toTitle = (filename, category) => {
    const base = filename.replace(/\.[^/.]+$/, "")
    const cleaned = base.replace(/[-_]+/g, " ").trim()
    const pretty = cleaned.length ? cleaned[0].toUpperCase() + cleaned.slice(1) : category
    return `${category}: ${pretty}`
  }

  const buildImages = (category, filenames, startId) => {
    const items = filenames
      .filter((f) => imageExtensions.some((ext) => f.toLowerCase().endsWith(ext)))
      .map((filename, idx) => ({
        id: startId + idx,
        src: `/${filename}`,
        alt: `${category} waterproofing work image ${idx + 1}`,
        category,
        title: toTitle(filename, category),
      }))
    return items
  }

  useEffect(() => {
    let mounted = true

    fetch(`${API_BASE}/api/gallery`)
      .then((r) => r.json())
      .then((json) => {
        if (!mounted) return
        if (!json?.ok) return

        const images = Array.isArray(json?.data?.images) ? json.data.images : []

        const cloud = images
          .filter((img) => img?.source === "cloud" && typeof img?.url === "string" && img.url.length)
          .map((img, idx) => ({
            id: img.publicId || `cloud:${img.url}`,
            src: img.url,
            alt: `Uploaded waterproofing work image ${idx + 1}`,
            category: "Uploads",
            title: "Uploads",
          }))

        setUploadedImages(cloud)
      })
      .catch(() => {})

    return () => {
      mounted = false
    }
  }, [])

  const galleryImages = useMemo(() => {
    const base = [
      ...buildImages("Membrane", membraneFiles, 1),
      ...buildImages("Epoxy", epoxyFiles, 1 + membraneFiles.length),
      ...buildImages("Chemical", chemicalFiles, 1 + membraneFiles.length + epoxyFiles.length),
      ...buildImages("Rehabilitation", rehabFiles, 1 + membraneFiles.length + epoxyFiles.length + chemicalFiles.length),
    ]

    return [...uploadedImages, ...base]
  }, [uploadedImages])

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  const visibleImages = filteredImages.slice(0, visibleCount)
  const canLoadMore = visibleCount < filteredImages.length

  return (
    <>
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-[#e8e4dc] to-[#c8bdb0]">
          <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-[#2a2a2a] mb-6 text-balance">Gallery</h1>
            <p className="text-xl text-[#2a2a2a]/70 leading-relaxed max-w-2xl mx-auto">
              A quick look at our waterproofing work — membranes, epoxy flooring, chemical treatments, grouting, and rehabilitation across real sites.
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="bg-white py-8 sticky top-20 z-40 border-b border-[#e8e4dc]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category)
                    setVisibleCount(DEFAULT_VISIBLE)
                  }}
                  className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-[#c17a5c] text-white"
                      : "bg-[#f8f7f5] text-[#2a2a2a] hover:bg-[#e8e4dc]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleImages.map((image, index) => (
                <div
                  key={image.id}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-[#e8e4dc] cursor-pointer"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a2a2a]/80 via-[#2a2a2a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="inline-block px-3 py-1 bg-[#c17a5c] text-white text-xs font-medium rounded-full mb-2">
                        {image.category}
                      </span>
                      <h3 className="text-white font-semibold text-lg">{image.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {canLoadMore && (
              <div className="text-center mt-12">
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredImages.length)}
                  className="px-8 py-3 border-2 border-[#2a2a2a] text-[#2a2a2a] rounded-full font-medium hover:bg-[#c17a5c] hover:text-white hover:border-[#c17a5c] transition-all"
                >
                  Load More
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Instagram Section */}
        <section className="bg-[#e8e4dc] py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] mb-4">Follow Our Journey</h2>
              <p className="text-[#2a2a2a]/70 leading-relaxed">
                Follow our latest waterproofing projects, tips, and before/after transformations.
              </p>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#c17a5c] to-[#a0866f] text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-xl transition-all group"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @hacotechproofing
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Instagram Grid Preview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-5xl mx-auto">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-[#c8bdb0] rounded-lg overflow-hidden">
                  <img
                    src={galleryImages[i - 1]?.src || "/placeholder.svg"}
                    alt={`Instagram post ${i}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2a2a2a] text-center mb-16">Client Feedback</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#f8f7f5] rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-[#c17a5c]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#2a2a2a]/80 mb-6 leading-relaxed">
                  "Our wall dampness issue kept coming back. Their chemical treatment + crack sealing was thorough and the team explained the process clearly. Strongly recommended."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#c17a5c] rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-[#2a2a2a]">Commercial Client</h4>
                    <p className="text-sm text-[#2a2a2a]/60">Chemical waterproofing</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f7f5] rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-[#c17a5c]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#2a2a2a]/80 mb-6 leading-relaxed">
                  "The team did a great job with our epoxy flooring. The finish is seamless and easy to maintain. Good coordination and on-time delivery."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#c17a5c] rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-[#2a2a2a]">Industrial Client</h4>
                    <p className="text-sm text-[#2a2a2a]/60">Epoxy flooring</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f7f5] rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-[#c17a5c]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#2a2a2a]/80 mb-6 leading-relaxed">
                  "We had seepage near the tank area and recurring cracks. The pressure grouting was neat and effective. No leakage after rains so far."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#c17a5c] rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-[#2a2a2a]">Residential Client</h4>
                    <p className="text-sm text-[#2a2a2a]/60">Grouting & crack sealing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#c17a5c] py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Need Waterproofing for Your Site?</h2>
            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Share your issue — seepage, leakage, damp walls, cracks, or flooring — and we’ll recommend the right system with an estimate.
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
