"use client"

import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import Footer from "../../components/Footer"
import { Star } from "lucide-react"

// Navbar ko dynamic import karo taake SSR me na chale
const Navbar = dynamic(() => import("../../components/Navbar"), { ssr: false })

// Deals with ratings
const deals = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  name: `Deal ${i + 1}`,
  image: `/deal-${i + 1}.jpg`,
  rating: Math.floor(Math.random() * 3) + 3, // ⭐ Random rating 3–5
}))

export default function DealsPage() {
  const handleWhatsAppOrder = (dealName: string) => {
    const whatsappNumber = "923112588004"
    const message = `Hi! I want to order ${dealName}`
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <div className="min-h-screen bg-yellow-200 mt-2">
      <Navbar />
      <section className="py-16 px-4">
        <h1 className="text-4xl font-extrabold text-center mb-12 text-red-600">
          Amazing Deals
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-yellow-100 rounded-xl shadow-lg p-4 flex flex-col items-center hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              {/* Deal Name */}
              <div className="text-2xl font-extrabold text-red-600 mb-2">
                {deal.name}
              </div>

              {/* Ratings */}
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 transition-transform duration-300 ${
                      i < deal.rating
                        ? "text-yellow-500 fill-yellow-500 hover:scale-125"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Deal Image */}
              <img
                src={deal.image}
                alt={deal.name}
                className="w-full h-64 object-contain mb-4 rounded"
              />

              {/* Order Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleWhatsAppOrder(deal.name)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full shadow-md shadow-green-400/50 hover:shadow-green-500/70 transition-all duration-300"
              >
                Order Via WhatsApp
              </motion.button>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
