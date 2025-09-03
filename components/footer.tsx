"use client"

import { motion } from "framer-motion"
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Twitter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary via-accent to-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <div className="space-y-4 flex flex-col items-start">
            <Image
              src="/logo.jpg"
              alt="Roll n Roll Logo"
              width={180}   // 🔥 bada logo
              height={180}
              className="rounded-full shadow-lg"
              priority
            />

            <motion.h3
              className="text-3xl font-bold gradient-text"
              style={{
                background: "linear-gradient(45deg, #fcba04, #ffffff, #fcba04)",
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              Roll n Roll
            </motion.h3>

            <p className="text-white/80 text-sm leading-relaxed max-w-sm">
              Delicious fast food delivered fresh to your doorstep. Experience the ultimate taste with our premium
              burgers, crispy fries, and refreshing drinks.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#fcba04]">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Menu", "Deals", "Burgers", "Locations", "About Us"].map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`}
                    className="text-white/80 hover:text-[#fcba04] transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#fcba04]">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 hover:text-[#fcba04]">
                <Phone className="w-4 h-4 text-secondary" />
                <span className="text-white/80 text-sm">+92 345 2503136</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-secondary" />
                <span className="text-white/80 text-sm">info@rollnroll.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-white/80 text-sm">Karachi, Pakistan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="text-white/80 text-sm">24/7 Open</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#fcba04]">Opening Hours</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/80">Monday - Friday</span>
                <span className="text-white">24 Hours</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/80">Saturday</span>
                <span className="text-white">24 Hours</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/80">Sunday</span>
                <span className="text-white">24 Hours</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 text-sm">© 2024 Roll n Roll. All rights reserved.</p>
          <p className="text-white/60 text-sm">Website Developed By Zenovate Digital.</p>
        </motion.div>
      </div>
    </footer>
  )
}
