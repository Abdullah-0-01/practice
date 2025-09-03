import React from 'react'

import { motion } from 'framer-motion'
import { Card, CardContent } from './ui/card'
import { Clock, Phone, Star } from 'lucide-react'
import MenuSection from './menu-section'
import InteractiveBurger from './interactive-burger'
import AIChatbot from "../components/ai-Chatbot"
import LargeOrderForm from './large-order-form'



const Hero = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-yellow-400 via-[#F44C3D] to-[#EA3B32] ">


        {/* Hero Section */}
        <section className="relative bg-red-700 overflow-hidden  min-h-screen flex items-center justify-center px-4 pt-16 bg-gradient-to-r from-yellow-400 via-[#F44C3D] to-[#EA3B32]">
          <div className="container mx-auto text-center">


            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-center drop-shadow-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                🍴 <span className="bg-gradient-to-r from-yellow-400 via-orange-200 to-yellow-500 bg-clip-text text-transparent animate-gradient-x">
                  Are you hungry?
                </span>
                <br />
                <span className="text-yellow-300">We deliver it fast!</span>
                <br />
                <span className="text-white">Hot, Fresh & Right on Time </span>
              </motion.h1>
            </motion.div>





            <motion.p
              className="text-lg md:text-2xl font-extrabold max-w-3xl mx-auto text-center bg-clip-text text-transparent drop-shadow-lg py-6"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #ff0000, #ff6600, #ffcc00, #ff6600, #ff0000)",
                backgroundSize: "300% auto",
              }}
              initial={{ opacity: 0, backgroundPosition: "0% center" }}
              animate={{ opacity: 1, backgroundPosition: "100% center" }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
            >
              🔥 <span className="text-yellow-300">Satisfy your cravings</span> with{" "}
              <span className="text-white">sizzling burgers</span>,
              <span className="text-yellow-300"> crispy Roll & golden fries</span>, <br />
              and <span className="text-white">ice-cold refreshing drinks</span> —
              <span className="text-yellow-300"> delivered in minutes!</span>
            </motion.p>







          </div>

          {/* Floating Food Icons */}
          {/* 🍔 Burger */}
          <motion.div
            className="absolute top-20 left-10 text-6xl opacity-100"
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            🍔
          </motion.div>

          {/* 🍟 Fries */}
          <motion.div
            className="absolute bottom-20 right-10 text-5xl opacity-100"
            animate={{ y: [0, -25, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            🍟
          </motion.div>

          {/* 🥤 Drink */}
          <motion.div
            className="absolute top-1/2 right-20 text-4xl opacity-30"
            animate={{ y: [0, -10, 0], x: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            🥤
          </motion.div>

          {/* 🍕 Pizza */}
          <motion.div
            className="absolute top-40 right-1/4 text-5xl opacity-80"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            🍕
          </motion.div>

          {/* 🌭 Hotdog */}
          <motion.div
            className="absolute bottom-32 left-1/4 text-5xl opacity-40"
            animate={{ x: [0, -20, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            🌭
          </motion.div>

          {/* 🍗 Chicken Leg */}
          <motion.div
            className="absolute top-10 right-40 text-4xl opacity-40"
            animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            🍗
          </motion.div>

          {/* 🥪 Sandwich */}
          <motion.div
            className="absolute bottom-10 left-40 text-4xl opacity-100"
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            🥪
          </motion.div>

          {/* 🌮 Taco */}
          <motion.div
            className="absolute top-1/3 left-5 text-5xl opacity-100"
            animate={{ x: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            🌮
          </motion.div>

          {/* 🍩 Donut */}
          <motion.div
            className="absolute bottom-1/3 right-5 text-5xl opacity-40"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            🍩
          </motion.div>

          {/* 🍦 Ice Cream */}
          <motion.div
            className="absolute top-24 left-1/2 text-4xl opacity-100"
            animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            🍦
          </motion.div>

          {/* 🍖 Meat */}
          <motion.div
            className="absolute bottom-1/4 right-1/2 text-5xl opacity-10"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            🍖
          </motion.div>

          {/* 🥙 Wrap */}
          <motion.div
            className="absolute top-2/3 left-1/3 text-4xl opacity-30"
            animate={{ y: [0, -10, 0], x: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            🥙
          </motion.div>

          {/* 🥟 Dumpling */}
          <motion.div
            className="absolute bottom-2 left-1/2 text-4xl opacity-100"
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            🥟
          </motion.div>

        </section>

        {/* Quick Info Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-yellow-400 via-[#F44C3D] to-[#EA3B32]">
          <div className="container mx-auto">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Card 1 - Fast Delivery */}
              <Card
                onClick={() => window.open("https://wa.me/923112588004", "_blank")}
                className="group cursor-pointer text-center p-8 rounded-3xl bg-white/95 backdrop-blur-md shadow-2xl border-2 border-yellow-300 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(255,200,0,0.9)] hover:border-yellow-500 hover:bg-gradient-to-r hover:from-yellow-400 hover:via-orange-500 hover:to-red-500 hover:text-white"
              >
                <CardContent className="space-y-6">
                  <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-yellow-300/40 blur-md group-hover:blur-xl transition-all duration-500"></div>
                    <div className="relative w-20 h-20 bg-yellow-200/40 rounded-full flex items-center justify-center transition-colors duration-500 group-hover:bg-white/20">
                      <Clock className="w-10 h-10 text-yellow-600 drop-shadow-md group-hover:text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-extrabold tracking-wide group-hover:tracking-widest transition-all duration-500">
                    Fast Delivery
                  </h3>
                  <p className="text-lg text-muted-foreground transition-colors duration-300 group-hover:text-white/90">
                    Get your food delivered in <span className="font-bold">30 minutes</span> or less 🚀
                  </p>
                </CardContent>
              </Card>

              {/* Card 2 - Quality Food */}
              <Card
                onClick={() => window.open("https://wa.me/923112588004", "_blank")}
                className="group cursor-pointer text-center p-8 rounded-3xl bg-white/95 backdrop-blur-md shadow-2xl border-2 border-blue-300 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(0,191,255,0.8)] hover:border-blue-500 hover:bg-gradient-to-r hover:from-blue-400 hover:to-cyan-500 hover:text-white"
              >
                <CardContent className="space-y-6">
                  <div className="w-20 h-20 bg-blue-200/30 rounded-full flex items-center justify-center mx-auto transition-colors duration-500 group-hover:bg-white/20">
                    <Star className="w-10 h-10 text-blue-600 group-hover:text-white" />
                  </div>
                  <h3 className="text-3xl font-extrabold tracking-wide">Quality Food</h3>
                  <p className="text-lg text-muted-foreground transition-colors duration-300 group-hover:text-white/90">
                    Fresh ingredients and authentic flavors in every bite
                  </p>
                </CardContent>
              </Card>

              {/* Card 3 - Easy Ordering */}
              <Card
                onClick={() => window.open("https://wa.me/923112588004", "_blank")}
                className="group cursor-pointer text-center p-8 rounded-3xl bg-white/95 backdrop-blur-md shadow-2xl border-2 border-green-300 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(34,197,94,0.8)] hover:border-green-500 hover:bg-gradient-to-r hover:from-green-400 hover:to-green-600 hover:text-white"
              >
                <CardContent className="space-y-6">
                  <div className="w-20 h-20 bg-green-200/30 rounded-full flex items-center justify-center mx-auto transition-colors duration-500 group-hover:bg-white/20">
                    <Phone className="w-10 h-10 text-green-600 group-hover:text-white" />
                  </div>
                  <h3 className="text-3xl font-extrabold tracking-wide">Easy Ordering</h3>
                  <p className="text-lg text-muted-foreground transition-colors duration-300 group-hover:text-white/90">
                    Order directly through WhatsApp with just one click
                  </p>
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



        <AIChatbot />
      </div>
    </>
  )
}

export default Hero