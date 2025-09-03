"use client"

import { motion } from "framer-motion"
import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import Navbar from "../../components/Navbar"
import { toast } from "react-toastify"

const pizzas = [
  {
    id: 1,
    name: "Margherita Classic",
    description: "Fresh mozzarella, tomato sauce, and basil leaves",
    price: "Rs. 850",
    image: "/margherita-pizza-with-fresh-basil.png",
    size: "Large",
    spicy: false,
    popular: true,
  },
  {
    id: 2,
    name: "BBQ Chicken Supreme",
    description: "BBQ chicken, bell peppers, onions, and mozzarella",
    price: "Rs. 1200",
    image: "/bbq-chicken-pizza-with-vegetables.png",
    size: "Large",
    spicy: false,
    popular: true,
  },
  {
    id: 3,
    name: "Meat Lovers",
    description: "Pepperoni, sausage, beef, and bacon with extra cheese",
    price: "Rs. 1350",
    image: "/meat-lovers-pizza-with-multiple-meats.png",
    size: "Large",
    spicy: false,
    popular: true,
  },
  {
    id: 4,
    name: "Hawaiian Paradise",
    description: "Ham, pineapple, and mozzarella cheese",
    price: "Rs. 950",
    image: "/hawaiian-pizza.png",
    size: "Large",
    spicy: false,
    popular: false,
  },
  {
    id: 5,
    name: "Spicy Pepperoni",
    description: "Double pepperoni with jalapeños and hot sauce",
    price: "Rs. 1100",
    image: "/placeholder-t6oue.png",
    size: "Large",
    spicy: true,
    popular: false,
  },
  {
    id: 6,
    name: "Veggie Delight",
    description: "Bell peppers, mushrooms, olives, tomatoes, and onions",
    price: "Rs. 800",
    image: "/placeholder-qbkth.png",
    size: "Large",
    spicy: false,
    popular: false,
  },
]

export default function PizzaPage() {
  const handleWhatsAppOrder = (itemName: string, price: string) => {
    const message = `Hi! I want to order: ${itemName} (${pizzas.find((p) => p.name === itemName)?.size}) for ${price}`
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
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              opacity: 1, y: 0
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            initial={{ opacity: 0, y: 30 }}
          >
            Fresh Pizzas
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Wood-fired pizzas made with authentic Italian recipes and fresh ingredients!
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pizzas.map((pizza, index) => (
              <motion.div
                key={pizza.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 relative">
                  {pizza.popular && (
                    <Badge className="absolute top-2 left-2 z-10 bg-yellow-500 text-black font-bold">POPULAR</Badge>
                  )}
                  {pizza.spicy && <Badge className="absolute top-2 right-2 z-10 bg-red-500 text-white">🌶️ SPICY</Badge>}
                  <div className="relative">
                    <img
                      src={pizza.image || "/placeholder.svg"}
                      alt={pizza.name}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute bottom-2 right-2 bg-blue-500 text-white">{pizza.size}</Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{pizza.name}</h3>
                    <p className="text-muted-foreground mb-4">{pizza.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-primary">{pizza.price}</span>
                    </div>
                    <Button
                      onClick={() => handleWhatsAppOrder(pizza.name, pizza.price)}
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
