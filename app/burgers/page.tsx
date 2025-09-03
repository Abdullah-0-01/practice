"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "../../components/ui/card"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import { Star } from "lucide-react"

const burgers = [
  { id: 1, name: "Zinger Special Burger", price: "Rs. 500", rating: 4.5 },
  { id: 2, name: "Crispy Zinger Burger", price: "Rs. 420", rating: 4 },
  { id: 3, name: "Double Zinger Burger", price: "Rs. 650", rating: 5 },
  { id: 4, name: "Fish Zinger Burger", price: "Rs. 600", rating: 4.5 },
  { id: 5, name: "Steam Zinger Burger", price: "Rs. 520", rating: 4 },
  { id: 6, name: "Special Chicken Burger", price: "Rs. 400", rating: 4.5 },
  { id: 7, name: "Chicken Burger", price: "Rs. 320", rating: 4 },
  { id: 8, name: "BBQ Chicken Burger", price: "Rs. 350", rating: 4.5 },
  { id: 9, name: "Chicken Mayo Garlic Burger", price: "Rs. 350", rating: 5 },
  { id: 10, name: "Grilled Chicken Burger", price: "Rs. 350", rating: 4 },
  { id: 11, name: "Special Beef Burger", price: "Rs. 430", rating: 4.5 },
  { id: 12, name: "Beef Burger", price: "Rs. 350", rating: 4 },
  { id: 13, name: "Beef Mayo Garlic Burger", price: "Rs. 370", rating: 4.5 },
  { id: 14, name: "Grilled Beef Burger", price: "Rs. 400", rating: 4 },
  { id: 15, name: "Extra Cheese Topping", price: "Rs. 80", rating: 5 },
]

export default function BurgersPage() {
  const handleWhatsAppOrder = (itemName: string) => {
    const message = `Hi! I want to order: ${itemName}`
    const whatsappUrl = `https://wa.me/923112588004?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-yellow-100 to-yellow-300">
        <Navbar />

        <section className="py-16 px-4 mt-6">
          <div className="container mx-auto">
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
              Burger Menu 🍔
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {burgers.map((burger, index) => (
                <motion.div
                  key={burger.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="shadow-md hover:shadow-lg transition-all duration-300 rounded-xl">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-2xl font-extrabold mb-2">{burger.name}</h3>
                      <p className="text-lg font-bold text-orange-600 mb-4">{burger.price}</p>

                      {/* ⭐ Rating Section */}
                      <div className="flex justify-center items-center mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(burger.rating)
                                ? "text-yellow-500 fill-yellow-500"
                                : i < burger.rating
                                ? "text-yellow-500 fill-yellow-500 opacity-50"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-700">{burger.rating} / 5</span>
                      </div>

                      {/* WhatsApp Order Button */}
                      <button
                        onClick={() => handleWhatsAppOrder(burger.name)}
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
