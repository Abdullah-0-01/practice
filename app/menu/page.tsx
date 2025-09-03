"use client"

import React from "react"
import Navbar from "../../components/Navbar"
import MenuSection from "../../components/menu-section"
import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import Footer from "../../components/Footer"

const Page = () => {
  const handleWhatsAppOrder = (itemName: string) => {
    const phoneNumber = "923112588004" // ✅ apna WhatsApp number (without +)
    const message = `Hello! I want to order: ${itemName}. 🍔 Please confirm my order.`
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <div className="bg-yellow-100 -my-16">
      <Navbar />
      <MenuSection />

      {/* Call to Action */}
      <motion.div
        className="text-center mt-12 md:mt-20 px-4 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <motion.h3
          className="text-2xl md:text-3xl font-extrabold mb-4 leading-snug"
          style={{
            background: "linear-gradient(90deg, #16a34a, #22c55e, #15803d)",
            backgroundSize: "300% 300%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          Didn’t find what you were looking for?
        </motion.h3>

        <p className="text-muted-foreground mb-6 md:mb-8 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Reach out to us on WhatsApp for{" "}
          <span className="font-semibold text-green-600">custom orders</span> and{" "}
          <span className="font-semibold text-green-600">special requests</span>.
        </p>

        <motion.button
          onClick={() => handleWhatsAppOrder("Custom Order")}
          whileHover={{ scale: 1.07, boxShadow: "0px 8px 24px rgba(34,197,94,0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center justify-center px-8 py-3 rounded-full text-lg font-semibold transition-all bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 text-white shadow-md"
          style={{ minHeight: "52px" }}
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Chat with Us
        </motion.button>
      </motion.div>

      <Footer />
    </div>
  )
}

export default Page
