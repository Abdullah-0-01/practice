"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "../../components/ui/card"
import Navbar from "../../components/Navbar"
import { Star } from "lucide-react"
import Footer from "../../components/Footer"

const rolls = [
  { id: 1, name: "Chicken Special Roll", price: "Rs. 270", top: true },
  { id: 2, name: "Chicken Chatni Roll", price: "Rs. 210", top: false },
  { id: 3, name: "Chicken Mayo Garlic Roll", price: "Rs. 260", top: true },
  { id: 4, name: "Chicken Cheese Roll", price: "Rs. 260", top: false },
  { id: 5, name: "Chicken Crispy Roll", price: "Rs. 400", top: true },
  { id: 6, name: "Chicken Junior Crispy Roll", price: "Rs. 270", top: false },
  { id: 7, name: "Chicken Crispy Cheese Roll", price: "Rs. 460", top: true },
  { id: 8, name: "Chicken Malai Roll", price: "Rs. 250", top: false },
  { id: 9, name: "Beef Boti Roll", price: "Rs. 220", top: false },
  { id: 10, name: "Beef Mayo Garlic Roll", price: "Rs. 270", top: true },
  { id: 11, name: "Beef Cheese Roll", price: "Rs. 270", top: false },
  { id: 12, name: "Beef Boti Special Roll", price: "Rs. 270", top: true },
  { id: 13, name: "Beef Kabab Roll", price: "Rs. 180", top: false },
  { id: 14, name: "Beef Kabab Mayo Garlic Roll", price: "Rs. 210", top: false },
]

// your WhatsApp number without "+" and dashes
const WHATSAPP = "923112588004"

export default function RollsPage() {
  const handleWhatsAppOrder = (itemName: string) => {
    const message = `Hi! I want to order: ${itemName}`
    const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50">
      <Navbar />

      <section className="py-16 px-4">
        <div className="container mx-auto">
          {/* Heading */}
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-center mb-10"
            style={{
              background: "linear-gradient(90deg,#ff512f,#ff9966,#ff512f)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            Rolls Menu 🌯
          </motion.h1>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rolls.map((roll, index) => (
              <motion.div
                key={roll.id}
                initial={{ opacity: 0, scale: 0.92, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ scale: 1.03 }}
              >
                <Card
                  className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                    roll.top ? "border-2 border-orange-500 shadow-lg shadow-orange-200" : "shadow-md"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold">{roll.name}</h3>
                        <p className="text-lg font-semibold text-orange-600 mt-1">{roll.price}</p>
                      </div>

                      {/* Stars for top-selling items */}
                      {roll.top && (
                        <motion.div
                          className="flex items-center gap-1"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          {Array.from({ length: 5 }).map((_, i) => (
                            <motion.span
                              key={i}
                              initial={{ scale: 0.8, rotate: -10 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ delay: 0.25 + i * 0.06 }}
                              className="inline-flex"
                            >
                              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            </motion.span>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    <div className="mt-5">
                      <button
                        onClick={() => handleWhatsAppOrder(roll.name)}
                        className="w-full rounded-full bg-green-600 hover:bg-green-700 text-white py-2 shadow-md shadow-green-300 transition-all"
                      >
                        Order via WhatsApp
                      </button>
                      <p className="text-[11px] text-gray-500 mt-2 text-center">📞 +92 311 2588004</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
    <Footer/>
    </>
  )
}
