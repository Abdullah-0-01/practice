"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Phone, Clock, MessageCircle } from "lucide-react"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", message: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const phoneNumber = "923112588004" // WhatsApp number (92 bina + ke)
    const text = `Hello! My name is ${form.name}. %0A%0A${form.message}`
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank")
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-[#ff0000] via-[#ff6600] to-[#ffcc00] flex flex-col items-center py-16 px-4">
        
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-lg"
        >
          📞 Contact Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-xl text-white/90 max-w-2xl text-center mb-12"
        >
          Have questions or want to place an order? Get in touch with us directly or send a WhatsApp message.
        </motion.p>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mb-16">
          {[
            { icon: <Phone className="w-8 h-8 text-[#ffcc00]" />, title: "Phone", detail: "+92 311 2588004" },
            { icon: <Clock className="w-8 h-8 text-[#ffcc00]" />, title: "Working Hours", detail: "Daily: 7:00 PM - 4:00 AM (Late Night Service)" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="flex flex-col items-center bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transform transition"
            >
              {item.icon}
              <h3 className="text-lg font-semibold text-gray-800 mt-3">{item.title}</h3>
              <p className="text-gray-600 mt-1 text-center">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us Your Message</h2>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#ff6600] outline-none"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#ff6600] outline-none"
            ></textarea>
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#ff0000] via-[#ff6600] to-[#ffcc00] text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:opacity-90 transition"
            >
              <MessageCircle className="w-5 h-5" />
              Send via WhatsApp
            </motion.button>
          </form>
        </motion.div>
      </div>
      <Footer />
    </>
  )
}

export default ContactPage
