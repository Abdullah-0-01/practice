"use client"

import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { Menu, X, MapPin, Home, UtensilsCrossed, Mail } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/locations", label: "Branches", icon: MapPin },
    { href: "/menu", label: "Menu", icon: UtensilsCrossed },
    { href: "/contact", label: "Contact", icon: Mail },
  ]

  return (
    <div className=" bg-red-400">
    <nav className="fixed top-0 left-0 right-0 z-50  backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo + Brand */}
          <Link href="/" className="flex items-center space-x-3">
            <Image 
              src="/logo.jpg"
              alt="Roll n Roll Logo"
              width={60}
              height={60}
              priority
              className="w-16 h-14 md:w-24 md:h-24 rounded-full border-2 border-gray-200 shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 ease-in-out"


            />

            <motion.h1
              className="text-4xl font-extrabold"
              style={{
                background:
                  "linear-gradient(45deg, #ff0000, #ff4d4d, #ff1a75, #b30000, #ff0000)", // 🔥 red gradient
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
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              Roll n Roll
            </motion.h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 font-medium transition-all duration-300
                           text-foreground hover:text-transparent hover:bg-clip-text 
                           hover:bg-gradient-to-r hover:from-red-600 hover:via-orange-500 hover:to-yellow-500"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          className="md:hidden overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-3 py-2 font-medium 
                           text-foreground transition-all duration-300
                           hover:text-transparent hover:bg-clip-text 
                           hover:bg-gradient-to-r hover:from-red-600 hover:via-orange-500 hover:to-yellow-500"
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
    </div>
  )
}
