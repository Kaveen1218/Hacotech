"use client"

import { motion } from "framer-motion"
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-[#E8E4DC] text-[#2D2D2D] py-16 px-4 md:px-6 lg:px-8 pb-24 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#CFC6B5]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h3 className="text-2xl font-bold mb-4">Hacotech</h3>
            <p className="text-black/70 mb-4">
              Premium waterproofing solutions for homes and commercial spaces.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  href="#"
                  className="bg-black/10 p-2 rounded-full hover:bg-black/15 transition-all"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-black/70">
              {["Terrace Waterproofing", "Bathroom Sealing", "Basement Protection", "Roof Insulation"].map((item) => (
                <li key={item}>
                  <motion.a whileHover={{ x: 5 }} href="#" className="hover:text-white transition-colors">
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-black/70">
              {["About Us", "Projects", "Contact", "Blog"].map((item) => (
                <li key={item}>
                  <motion.a whileHover={{ x: 5 }} href="#" className="hover:text-white transition-colors">
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-black/70">
              {["Privacy Policy", "Terms of Service", "Warranty", "FAQ"].map((item) => (
                <li key={item}>
                  <motion.a whileHover={{ x: 5 }} href="#" className="hover:text-white transition-colors">
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-black/10 pt-8 text-center text-black/60"
        >
          <p>&copy; 2025 Hacotech. All rights reserved. | Premium Waterproofing Solutions</p>
        </motion.div>
      </div>
    </footer>
  )
}
