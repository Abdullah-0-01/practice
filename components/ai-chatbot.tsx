"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"

interface Message {
  id: number
  text: string
  isBot: boolean
  timestamp: Date
}

const predefinedQuestions = [
  "What are your most popular burgers?",
  "What are your delivery charges?",
  "How long does delivery take?",
  "Do you have any current deals or offers?",
  "What payment methods do you accept?",
  "Can I customize my burger?",
  "Do you deliver to my area?",
  "What are your opening hours?",
  "What sizes do your meals come in?",
  "Can I track my order?",
  "Do you offer combo meals?",
  "What drinks do you have available?",
  "Can I cancel or modify my order?",
  "Do you have kids' meals?",
  "What are your spiciness levels?",
  "Do you offer catering services?",
  "How fresh are your ingredients?",
  "Can I order in advance?",
]

const botResponses: { [key: string]: string } = {
  "What are your most popular burgers?":
    "Our most popular burgers are the Zinger Burger, Double Zinger Burger, and BBQ Chicken Burger! They're customer favorites with amazing taste and quality ingredients.",

  "What are your delivery charges?":
    "Delivery is depend on distance!.",

  "How long does delivery take?":
    "We deliver your fresh, hot food within 30-45 minutes! Our fast delivery ensures you get your meal while it's still hot and delicious.",
  "Do you have any current deals or offers?":
    "Yes! Check our Deals page for amazing offers. We regularly have combo deals, family packages, and special discounts!",
  "What payment methods do you accept?":
    "We accept cash on delivery, JazzCash, EasyPaisa, and bank transfers. Payment is easy and secure!",
  "Can I customize my burger?":
    "You can add or remove ingredients, choose your spice level, and make it exactly how you like it. Just mention your preferences when ordering!",
  "Do you deliver to my area?":
    "We deliver across Karachi! Contact us on WhatsApp at +923112588004 to confirm delivery to your specific area.",
  "What are your opening hours?":
    "We're open 7:00 PM – 4:30 AM You can order anytime, day or night. Fresh food delivered round the clock!",
  
  "What sizes do your meals come in?":
    "We offer Regular and Large sizes for most items. Large portions are perfect for sharing or if you're extra hungry!",
  "Can I track my order?":
    "Yes! Once you place your order through WhatsApp, we'll keep you updated with preparation and delivery status.",
  "Do you offer combo meals?":
    "Yes! Our combo meals include burger + fries + drink at great prices. Perfect value for a complete meal!",
  "What drinks do you have available?":
    "We have soft drinks, All drinks are served chilled and fresh!",
  "Can I cancel or modify my order?":
    "You can cancel or modify your order within 5 minutes of placing it. Contact us immediately on WhatsApp for changes!",
  "Do you have kids' meals?":
    "Yes! Our kids' meals include mini burgers, chicken nuggets, fries, and a drink - perfect portions for children!",
  "What are your spiciness levels?":
    "We offer Mild, Medium, and Spicy levels. You can choose your preferred spice level for any item!",
  "Do you offer catering services?":
    "Yes! We provide catering for parties, events, and corporate functions. Use our Large Order Form for bulk orders!",
  "How fresh are your ingredients?":
    "All our ingredients are fresh daily! We use premium quality meat, fresh vegetables, and authentic spices for the best taste.",
  "Can I order in advance?":
    "Yes! You can place advance orders for parties or events. Contact us on WhatsApp to schedule your order!",
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your Roll n Roll assistant! 🍔 How can I help you today? Click on any question below or ask me anything!",
      isBot: true,
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")

  const handleQuestionClick = (question: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      text: question,
      isBot: false,
      timestamp: new Date(),
    }

    const botResponse: Message = {
      id: messages.length + 2,
      text:
        botResponses[question] ||
        "Thanks for your question! For specific details, please contact us on WhatsApp at +92 311 2588004. Our team will be happy to help you! 😊",
      isBot: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage, botResponse])
  }

  const handleSendMessage = () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    }

    const botResponse: Message = {
      id: messages.length + 2,
      text: "Thanks for your message! For the best assistance with your specific question, please contact us directly on WhatsApp at +92 345 2503136. Our team is available 24/7 to help you! 🍔",
      isBot: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage, botResponse])
    setInputText("")
  }

  return (
    <>
{/* Chatbot Toggle Button */}
<motion.div
  className="fixed bottom-6 right-6 z-50"
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
>
  <Button
    onClick={() => setIsOpen(!isOpen)}
    className="w-14 h-14 md:w-16 md:h-16 rounded-full relative overflow-hidden group"
  >
    {/* Moving Yellow Gradient Background */}
    <motion.div
      className="absolute inset-0 bg-red-700 rounded-full"
      animate={{ x: ["0%", "100%", "0%"] }}
      transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
    />

    {/* Glow Effect */}
    <span className="absolute inset-0 bg-gradient-to-tr from-yellow-300 via-yellow-400 to-yellow-600 opacity-40 blur-xl animate-pulse"></span>

    {/* Robot Head */}
    <span className="relative z-10 flex flex-col items-center justify-center">
      {/* Antenna */}
      <div className="w-1 h-2 bg-black rounded-full mb-1"></div>

      {/* Face */}
      <div className="w-8 h-6 bg-black rounded-md flex items-center justify-center space-x-2">
        {/* Eyes */}
        <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
        <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse delay-200"></span>
      </div>
    </span>
  </Button>
</motion.div>



      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] z-40"
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="shadow-2xl border-0 overflow-hidden rounded-2xl backdrop-blur-lg bg-white/90">
  <CardHeader className="bg-gradient-to-r from-primary to-accent text-white p-4 rounded-t-2xl">
    <CardTitle className="flex items-center space-x-2">
      <Bot className="w-5 h-5" />
      <span className="text-lg font-semibold">Roll n Roll Assistant</span>
    </CardTitle>
  </CardHeader>

  <CardContent className="p-0">
    {/* Messages Area */}
    <div className="h-80 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-gray-100">
      {messages.map((message) => (
        <motion.div
          key={message.id}
          className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className={`flex items-start space-x-2 max-w-[75%] ${message.isBot ? "" : "flex-row-reverse space-x-reverse"}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md ${
                message.isBot ? "bg-gradient-to-r from-primary to-accent" : "bg-gradient-to-r from-indigo-500 to-purple-500"
              }`}
            >
              {message.isBot ? (
                <Bot className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>
            <div
              className={`rounded-2xl px-4 py-2 shadow-sm text-sm leading-relaxed ${
                message.isBot ? "bg-white border border-gray-200 text-gray-800" : "bg-gradient-to-r from-primary to-accent text-white"
              }`}
            >
              <p>{message.text}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Quick Questions */}
    <div className="p-4 border-t bg-white">
      <p className="text-sm font-semibold text-gray-700 mb-3">Quick Questions:</p>
      <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto">
        {predefinedQuestions.slice(0, 6).map((question, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className="text-left justify-start h-auto p-2 text-xs bg-gray-50 hover:bg-primary/10 rounded-lg transition"
            onClick={() => handleQuestionClick(question)}
          >
            {question}
          </Button>
        ))}
      </div>
    </div>

    {/* Input Area */}
    <div className="p-4 border-t bg-gray-50">
      <div className="flex space-x-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Type your message..."
          className="flex-1 px-3 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
        />
        <Button
          onClick={handleSendMessage}
          size="sm"
          className="rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-md"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  </CardContent>
</Card>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

