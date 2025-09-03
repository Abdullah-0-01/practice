"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "../../components/ui/card"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import { Star } from "lucide-react"

const kahusa = [
  { id: 1, name: "Chicken BBQ Kahusa", price: "Rs. 400", rating: 5 },
]

export default function KahusaPage() {
  const handleWhatsAppOrder = (itemName: string) => {
    const message = `Hi! I want to order: ${itemName}`
    const whatsappUrl = `https://wa.me/923112588004?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-yellow-200 to-yellow-400">
        <Navbar />

        <section className="py-16 px-4 mt-6">
          <div className="container mx-auto">
            {/* Animated Heading */}
            <motion.h1
              className="text-5xl md:text-6xl font-extrabold text-center mb-10"
              style={{
                background: "linear-gradient(90deg,#ff512f,#dd2476,#ff512f)",
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Chicken BBQ Kahusa 🍲🔥
            </motion.h1>

            {/* Menu Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
              {kahusa.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="shadow-md hover:shadow-xl transition-all duration-300 rounded-xl bg-white/90 backdrop-blur border-2 border-orange-500 animate-pulse">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-2xl font-extrabold mb-2">{item.name}</h3>
                      <p className="text-lg font-bold text-orange-600 mb-4">{item.price}</p>

                      {/* ⭐ Rating Section */}
                      <div className="flex justify-center items-center mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(item.rating)
                                ? "text-yellow-500 fill-yellow-500"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-700">{item.rating} / 5</span>
                      </div>

                      {/* WhatsApp Order Button */}
                      <button
                        onClick={() => handleWhatsAppOrder(item.name)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full shadow-md hover:shadow-green-400 transition-all py-2"
                      >
                        Order via WhatsApp
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
