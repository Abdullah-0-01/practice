"use client"

import { motion } from "framer-motion"
import { Button } from "../../components/ui/button"
import { Card, CardContent } from "components/ui/card"
import { Phone, Clock, Star } from "lucide-react"
import MenuSection from "components/menu-section"
import LargeOrderForm from "@/components/LargeOrderForm"
import InteractiveBurger from "components/interactive-burger"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import AIChatbot from "components/ai-Chatbot"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-card via-background to-card min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-balance"
              style={{
                background: "linear-gradient(45deg, #fcba04, #a50104, #590000, #fcba04)",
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
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              Delicious Food
              <br />
              <motion.span
                style={{
                  background: "linear-gradient(45deg, #a50104, #590000, #fcba04, #a50104)",
                  backgroundSize: "200% 200%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                Delivered Fast
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Experience the ultimate fast food journey with our mouth-watering burgers, crispy fries, and refreshing
              drinks. Order now and taste the difference!
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Order Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 bg-transparent"
              >
                View Menu
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Food Icons */}
        <motion.div
          className="absolute top-20 left-10 text-6xl opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          🍔
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 text-5xl opacity-20"
          animate={{
            y: [0, -15, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          🍟
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-20 text-4xl opacity-20"
          animate={{
            y: [0, -10, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          🥤
        </motion.div>
      </section>

      {/* Quick Info Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Fast Delivery</h3>
                <p className="text-muted-foreground">Get your food delivered in 30 minutes or less</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                  <Star className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold">Quality Food</h3>
                <p className="text-muted-foreground">Fresh ingredients and authentic flavors in every bite</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Easy Ordering</h3>
                <p className="text-muted-foreground">Order directly through WhatsApp with just one click</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <MenuSection />

      {/* Large Order Form Section */}
      <LargeOrderForm />

      {/* Interactive Burger Component */}
      <InteractiveBurger />

      {/* Footer and AI Chatbot */}
      <Footer />
      <AIChatbot />
    </div>
  )
}
