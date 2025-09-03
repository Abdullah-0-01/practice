"use client"

import { motion } from "framer-motion"
import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import Navbar from "components/Navbar"
import { toast } from "react-toastify"

const burgers = [
  {
    id: 1,
    name: "Zinger Burger",
    description: "Crispy chicken fillet with spicy mayo, lettuce, and tomato",
    price: "Rs. 450",
    image: "/delicious-zinger-burger-with-fries.png",
    spicy: true,
    popular: true,
  },
  {
    id: 2,
    name: "Classic Beef Burger",
    description: "Juicy beef patty with cheese, lettuce, tomato, and special sauce",
    price: "Rs. 520",
    image: "/classic-beef-burger.png",
    spicy: false,
    popular: true,
  },
  {
    id: 3,
    name: "Chicken Deluxe",
    description: "Grilled chicken breast with avocado, bacon, and ranch dressing",
    price: "Rs. 580",
    image: "/chicken-deluxe-burger.png",
    spicy: false,
    popular: false,
  },
  {
    id: 4,
    name: "BBQ Bacon Burger",
    description: "Beef patty with BBQ sauce, crispy bacon, and onion rings",
    price: "Rs. 620",
    image: "/bbq-bacon-burger.png",
    spicy: false,
    popular: true,
  },
  {
    id: 5,
    name: "Spicy Fish Burger",
    description: "Crispy fish fillet with spicy tartar sauce and coleslaw",
    price: "Rs. 480",
    image: "/spicy-fish-burger.png",
    spicy: true,
    popular: false,
  },
  {
    id: 6,
    name: "Veggie Supreme",
    description: "Plant-based patty with fresh vegetables and herb mayo",
    price: "Rs. 420",
    image: "/veggie-burger-supreme.png",
    spicy: false,
    popular: false,
  },
]

export default function BurgersPage() {
  const handleWhatsAppOrder = (itemName: string, price: string) => {
    const message = `Hi! I want to order: ${itemName} for ${price}`
    const whatsappUrl = `https://wa.me/923452503136?text=${encodeURIComponent(message)}`

    toast.success(`Redirecting to WhatsApp for ${itemName}!`, {
      position: "top-right",
      autoClose: 2000,
    })

    setTimeout(() => {
      window.open(whatsappUrl, "_blank")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-black text-center mb-4"
            style={{
              background: "linear-gradient(45deg, #fcba04, #a50104, #590000, #fcba04)",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
             initial={{ opacity: 0, y: 30 }}
  animate={{
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: 4,
    repeat: Number.POSITIVE_INFINITY,
    ease: "easeInOut",
  }}
          >
            Our Burgers
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Handcrafted burgers made with the finest ingredients and served fresh!
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {burgers.map((burger, index) => (
              <motion.div
                key={burger.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 relative">
                  {burger.popular && (
                    <Badge className="absolute top-2 left-2 z-10 bg-yellow-500 text-black font-bold">POPULAR</Badge>
                  )}
                  {burger.spicy && <Badge className="absolute top-2 right-2 z-10 bg-red-500 text-white">🌶️ SPICY</Badge>}
                  <div className="relative">
                    <img
                      src={burger.image || "/placeholder.svg"}
                      alt={burger.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{burger.name}</h3>
                    <p className="text-muted-foreground mb-4">{burger.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-primary">{burger.price}</span>
                    </div>
                    <Button
                      onClick={() => handleWhatsAppOrder(burger.name, burger.price)}
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                    >
                      Order on WhatsApp
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
