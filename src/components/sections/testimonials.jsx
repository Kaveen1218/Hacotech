"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { useState, useEffect } from "react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Homeowner",
    text: "Outstanding service! They fixed my leaking terrace completely. The team was professional and the results exceeded expectations.",
    rating: 5,
  },
  {
    name: "Priya Singh",
    role: "Property Manager",
    text: "Hacotech protected our entire commercial complex. Best investment we made for building maintenance. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amit Patel",
    role: "Business Owner",
    text: "Dealt with severe dampness in my basement for years. Their waterproofing solution worked wonders. Thank you!",
    rating: 5,
  },
]

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative py-20 px-4 md:px-6 lg:px-8 bg-[#E8E4DC] pb-28 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#CFC6B5]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0095B6]">Client Testimonials</h2>
          <p className="text-lg text-muted-foreground">Hear from our satisfied customers</p>
        </motion.div>

        <div className="relative min-h-80">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === activeIndex ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              className={`absolute inset-0 ${index === activeIndex ? "block" : "hidden"}`}
            >
              <div className="bg-card border border-border rounded-xl p-8 md:p-12 text-center">
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-[#FFD700] fill-[#FFD700]" size={20} />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{testimonial.name}</h3>
                  <p className="text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeIndex ? "bg-[#0095B6] w-8" : "bg-border"
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
