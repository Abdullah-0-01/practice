"use client"

import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { MessageCircle, Star } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { cn } from "@/lib/utils"
import Link from "next/link"
// Removed duplicate categories declaration

interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  originalPrice?: string
  image: string
  category: string
  isPopular?: boolean
  isNew?: boolean
}

const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Zinger Burger Deal",
    description: "Crispy zinger chicken burger with fries and drink",
    price: "Rs. 599",
    originalPrice: "Rs. 699",
    image: "/delicious-zinger-burger-with-fries.png",
    category: "Deals",
    isPopular: true,
  },
  {
    id: "2",
    name: "Classic Beef Burger",
    description: "Juicy beef patty with fresh lettuce, tomato, and special sauce",
    price: "Rs. 449",
    image: "/classic-beef-burger.png",
    category: "Burgers",
  },
  {
    id: "3",
    name: "Chicken Wings (8 pcs)",
    description: "Crispy chicken wings with your choice of sauce",
    price: "Rs. 399",
    image: "/crispy-chicken-wings-with-sauce.png",
    category: "Chicken",
    isNew: true,
  },
  {
    id: "4",
    name: "Loaded Fries",
    description: "Crispy fries topped with cheese, bacon, and jalapeños",
    price: "Rs. 299",
    image: "/loaded-fries.png",
    category: "Sides",
  },
  {
    id: "5",
    name: "BBQ Pizza",
    description: "Wood-fired pizza with BBQ chicken and fresh vegetables",
    price: "Rs. 899",
    image: "/bbq-chicken-pizza-with-vegetables.png",
    category: "Pizza",
    isPopular: true,
  },
  {
    id: "6",
    name: "Chocolate Milkshake",
    description: "Rich and creamy chocolate milkshake topped with whipped cream",
    price: "Rs. 249",
    image: "/chocolate-milkshake-with-whipped-cream.png",
    category: "Drinks",
  },
]

const categories = ["All", "Deals", "Burgers", "Chicken", "Pizza", "Sides", "Drinks"]

export default function MenuSection() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState("All")

const handleWhatsAppOrder = (itemName: string) => {
  const phoneNumber = "923112588004"; // ✅ apna WhatsApp number (without +)
  const message = `Hello! I want to order: ${itemName}. 🍔 Please confirm my order.`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};


  const filteredItems =
    selectedCategory === "All" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 15,
        mass: 0.8,
      },
    },
  }

  return (
    <>

    <section className="mt-36 py-12 md:py-16 px-4 bg-background bg-yellow-100">

  <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 leading-tight"
              style={{
                background:
                  "linear-gradient(45deg, #ff0000, #ff7300, #ffd900, #00ff00, #00c3ff, #ff00c8, #ff0000)",
                backgroundSize: "400% 400%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Karachi’s Biggest Menu 🍔🍕🍗
            </motion.h2>

            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-black max-w-4xl mx-auto leading-relaxed">
              With <span className="text-red-600">Quality</span> &{" "}
              <span className="text-yellow-500">Taste</span> you can’t resist!
            </p>
          </motion.div>


      <div className="container mx-auto">
        {/* Section Header */}
     <motion.div
  className="text-center mb-12 md:mb-16"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, margin: "-50px" }}
>
  <motion.h2
    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 leading-tight"
    style={{
      background: "linear-gradient(45deg, #8b1538, #d4af37, #e6a532, #8b1538)",
      backgroundSize: "300% 300%",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}
    animate={{
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    Our Delicious Menu
  </motion.h2>
  <p className="text-lg sm:text-xl md:text-2xl text-black max-w-3xl mx-auto px-6 md:px-0 leading-relaxed font-extrabold">
    Discover our mouth-watering selection of <span className="text-yellow-500">burgers, Rolls , and drinks,</span> all crafted with the freshest ingredients to satisfy every craving.
  </p>
</motion.div>

{/* our button */}

   <div className="flex flex-wrap gap-4 justify-center mt-8 px-4">
      
      {/* Burgers */}
      <Link href="/burgers">
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Burgers
      </motion.button>
      </Link>

      {/* Pizza */}
      <Link href="/pizza">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
        >
          Pizza
        </motion.button>
      </Link>

      {/* Rolls */}
      <Link href="/rolls">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
        >
          Rolls
        </motion.button>
      </Link>

      {/* Tikka */}
      <Link href="/tikka">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
        >
       Chicken BBQ
      </motion.button>
      </Link>

      {/* Chinese Food */}
      <Link href="/chinessfood">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Chinese Food
      </motion.button>
      </Link>

      {/* Sandwiches */}
      <Link href="/sandwiches">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
        >
          Sandwiches
        </motion.button>
      </Link>


      {/* Broasts */}
      <Link href="/broasts">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Broasts
      </motion.button>
      </Link>

      {/* Fries */}
      <Link href="/fries">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Fries
      </motion.button>
      </Link>

      {/* Beef Items */}
      <Link href="/beefitems">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Beef Items
      </motion.button>
      </Link>


      
      <Link href="/deals">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Deals
      </motion.button>
      </Link>

          <Link href="/others">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Paratha And Others
      </motion.button>
      </Link>
              <Link href="/pasta">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Pasta
      </motion.button>
      </Link>

        <Link href="/chullu">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Chullu kabab
      </motion.button>
      </Link>
      <Link href="/khausa">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full text-black font-semibold bg-yellow-400 shadow-lg shadow-red-400/40 hover:shadow-red-500/50 transition-all duration-300"
      >
        Khausa
      </motion.button>
      </Link>


    </div>


    {/* Call to Action */}
{/* <motion.div
  className="text-center mt-12 md:mt-20 px-4"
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
    Reach out to us on WhatsApp for <span className="font-semibold text-green-600">custom orders  </span> 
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
</motion.div> */}


      </div>
    </section>
    </>
  )
}
