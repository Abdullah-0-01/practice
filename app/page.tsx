"use client"

import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Phone, Clock, Star } from "lucide-react"
import Hero from "../components/Hero"
import MenuSection from "../components/menu-section"
import LargeOrderForm from "../src/components/LargeOrderForm"
import InteractiveBurger from "../components/interactive-burger"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import AIChatbot from "../components/ai-Chatbot"


export default function FastFoodHomePage() {
  return (
    <>
   
    <Navbar/>
    <Hero/>
    <AIChatbot/>
    <Footer/>
    
    </>
  )
}
