"use client"

import { motion } from "framer-motion"
import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import Navbar from "../../components/Navbar"
import { toast } from "react-toastify"

const deals = [
  {
    id: 1,
    name: "Mega Combo Deal",
    description: "2 Zinger Burgers + 2 Large Fries + 2 Drinks",
    originalPrice: "Rs. 1200",
    dealPrice: "Rs. 899",
    discount: "25% OFF",
    image: "/delicious-zinger-burger-with-fries.png",
    validUntil: "Limited Time",
    popular: true,
  },
  {
    id: 2,
    name: "Family Feast",
    description: "4 Burgers + 4 Fries + 4 Drinks + 8 Wings",
    originalPrice: "Rs. 2500",
    dealPrice: "Rs. 1899",
    discount: "24% OFF",
    image: "/classic-beef-burger.png",
    validUntil: "This Week Only",
    popular: false,
  },
  {
    id: 3,
    name: "Student Special",
    description: "1 Burger + 1 Fries + 1 Drink",
    originalPrice: "Rs. 650",
    dealPrice: "Rs. 499",
    discount: "23% OFF",
    image: "/loaded-fries.png",
    validUntil: "Daily 2PM-6PM",
    popular: false,
  },
  {
    id: 4,
    name: "Pizza Party Deal",
    description: "2 Large Pizzas + 4 Drinks + Garlic Bread",
    originalPrice: "Rs. 1800",
    dealPrice: "Rs. 1299",
    discount: "28% OFF",
    image: "/bbq-chicken-pizza-with-vegetables.png",
    validUntil: "Weekend Special",
    popular: true,
  },
  {
    id: 5,
    name: "Wings & Things",
    description: "12 Wings + 2 Burgers + 2 Fries + 2 Drinks",
    originalPrice: "Rs. 1600",
    dealPrice: "Rs. 1199",
    discount: "25% OFF",
    image: "/crispy-chicken-wings-with-sauce.png",
    validUntil: "Monday Special",
    popular: false,
  },
  {
    id: 6,
    name: "Sweet Treat Combo",
    description: "2 Burgers + 2 Fries + 2 Milkshakes",
    originalPrice: "Rs. 1100",
    dealPrice: "Rs. 849",
    discount: "23% OFF",
    image: "/chocolate-milkshake-with-whipped-cream.png",
    validUntil: "Happy Hours",
    popular: false,
  },
]

export default function DealsPage() {
  const handleWhatsAppOrder = (itemName: string, dealPrice: string) => {
    const message = `Hi! I want to order the deal: ${itemName} for ${dealPrice}`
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
            Amazing Deals
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Save big with our exclusive combo deals and special offers!
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map((deal, index) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 relative">
                  {deal.popular && (
                    <Badge className="absolute top-2 left-2 z-10 bg-yellow-500 text-black font-bold">POPULAR</Badge>
                  )}
                  <div className="relative">
                    <img src={deal.image || "/placeholder.svg"} alt={deal.name} className="w-full h-48 object-cover" />
                    <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
                      {deal.discount}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{deal.name}</h3>
                    <p className="text-muted-foreground mb-4">{deal.description}</p>
                    <p className="text-sm text-orange-600 font-medium mb-3">⏰ {deal.validUntil}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-sm text-muted-foreground line-through">{deal.originalPrice}</span>
                        <span className="text-2xl font-bold text-primary ml-2">{deal.dealPrice}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleWhatsAppOrder(deal.name, deal.dealPrice)}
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
