"use client"

import { motion } from "framer-motion"

export function About() {
  return (
    <section id="about" className="relative py-20 px-4 md:px-6 lg:px-8 bg-[#E8E4DC] pb-28 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#CFC6B5]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/waterproofing.jpg"
              alt="Hacotech Team"
              className="w-full rounded-xl shadow-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0095B6]">About Hacotech</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are certified waterproofing specialists providing long-lasting protection for residential and
                commercial properties. With over a decade of industry expertise, we've helped thousands of customers
                protect their most valuable investments.
              </p>
            </div>

            <div className="space-y-4">
              <motion.div whileHover={{ x: 10 }} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#0095B6]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#0095B6] font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Expert Certification</h3>
                  <p className="text-muted-foreground">
                    All technicians are licensed and certified in modern waterproofing techniques
                  </p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 10 }} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#0095B6]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#0095B6] font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Quality Materials</h3>
                  <p className="text-muted-foreground">
                    We use only premium, eco-friendly, and proven waterproofing materials
                  </p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 10 }} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-[#0095B6]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#0095B6] font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Lifetime Support</h3>
                  <p className="text-muted-foreground">
                    Comprehensive warranty and ongoing maintenance support for peace of mind
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
