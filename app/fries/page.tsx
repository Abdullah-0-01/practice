"use client"

import Footer from "components/Footer"
import Navbar from "components/Navbar"
import { motion } from "framer-motion"
import React, { useEffect, useState } from "react"

const FriesPage = () => {
  const friesItems = [
    { name: "Plain Fries", price: 220 },
    { name: "Masala Fries", price: 250 },
    { name: "Mayo Fries", price: 280 },
    { name: "Chatpata Fries", price: 250 },
    { name: "Pizza Fries", price: 500 },
  ]

  const [windowWidth, setWindowWidth] = useState<number | null>(null)
  const [windowHeight, setWindowHeight] = useState<number | null>(null)

  // Run only on client
  useEffect(() => {
    setWindowWidth(window.innerWidth)
    setWindowHeight(window.innerHeight)
  }, [])

  // WhatsApp Order Handler
  const handleOrder = (itemName: string, price: number) => {
    const phoneNumber = "923112588004" // apna WhatsApp number yahan dalna
    const message = `Hello! I want to order ${itemName} - Rs. ${price}`
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <>
    <Navbar/>
    <div className="relative mt-10 min-h-screen bg-gradient-to-br from-red-400 via-red-600 to-red-500 flex flex-col items-center py-12 px-4 overflow-hidden">
      
      {/* Floating Fries Emojis - FULL PAGE */}
      {windowWidth !== null &&
        windowHeight !== null &&
        [...Array(25)].map((_, i) => {
          const randomX = Math.random() * windowWidth
          const randomDelay = Math.random() * 5
          const randomDuration = Math.random() * 6 + 6
          const randomSize = Math.floor(Math.random() * 30) + 20 // 20px - 50px

          return (
            <motion.span
              key={i}
              initial={{ y: windowHeight + 100, x: randomX }}
              animate={{ y: -100 }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                delay: randomDelay,
                ease: "linear",
              }}
              className="absolute select-none"
              style={{ fontSize: `${randomSize}px` }}
            >
              🍟
            </motion.span>
          )
        })}

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold text-white mb-10 z-10 text-center"
      >
        🍟 Fries Menu
      </motion.h1>

      {/* Fries List */}
      <div className="w-full max-w-2xl grid gap-6 z-10">
        {friesItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.7 }}
            className="flex justify-between items-center bg-yellow-100 rounded-2xl shadow-lg p-6 hover:scale-105 transform transition"
          >
            <div>
              <h2 className="text-2xl font-extrabold text-red-800">{item.name}</h2>
              <p className="text-lg text-green-600 font-bold">Rs. {item.price}</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => handleOrder(item.name, item.price)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl shadow-md"
            >
              Order via WhatsApp
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default FriesPage
