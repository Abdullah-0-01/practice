"use client"

import { motion } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Suspense } from "react"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import { Star } from "lucide-react"

// Pizza Data with ratings
const pizzas = [
  { id: 112, name: "Roll n Roll Special", prices: { small: 490, regular: 850, large: 1150 }, rating: 5 },
  { id: 113, name: "Chicken Tikka", prices: { small: 450, regular: 750, large: 1090 }, rating: 4 },
  { id: 114, name: "Chicken Fajitta", prices: { small: 450, regular: 750, large: 1090 }, rating: 4 },
  { id: 115, name: "Malai Boti", prices: { small: 450, regular: 750, large: 1090 }, rating: 5 },
  { id: 116, name: "Afghani Tikka", prices: { small: 450, regular: 750, large: 1090 }, rating: 3 },
  { id: 117, name: "Cheese Lover", prices: { small: 450, regular: 750, large: 1090 }, rating: 5 },
  { id: 118, name: "Vegetable Pizza", prices: { small: 450, regular: 750, large: 1090 }, rating: 4 },
  { id: 119, name: "Chicken Pepperoni’s", prices: { small: 450, regular: 750, large: 1090 }, rating: 5 },
  { id: 120, name: "Beef Pepperoni’s", prices: { small: 450, regular: 750, large: 1090 }, rating: 4 },
  { id: 121, name: "Tandoori Chicken", prices: { small: 450, regular: 750, large: 1090 }, rating: 5 },
  { id: 122, name: "Creamy Pizza", prices: { small: 450, regular: 750, large: 1090 }, rating: 3 },
  { id: 123, name: "Lava Pizza", prices: { small: 890, regular: 1390, large: null }, rating: 5 },
]

export default function Pizza() {
  const phone = "923112588004" // ✅ Pakistan format

  const handleOrder = (pizzaName: string, size: string, price: number) => {
    const message = `Hello, I want to order:\n🍕 *${pizzaName}* \nSize: ${size}\nPrice: Rs.${price}`
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <>
      <Navbar />
 
      <div className="relative min-h-screen bg-gradient-to-b mt-10 from-yellow-50 via-red-50 to-yellow-50 overflow-hidden">
        {/* 3D Pizza Model Background */}
        <div className="absolute inset-0 z-0 opacity-40">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[2, 2, 5]} />
            <Suspense fallback={null}>
              {/* Pizza base */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[1.5, 1.5, 0.3, 64]} />
                <meshStandardMaterial color="#facc15" />
              </mesh>

              {/* Pepperoni toppings */}
              {[...Array(20)].map((_, i) => {
                const radius = Math.random() * 1.2
                const angle = Math.random() * Math.PI * 2
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                return (
                  <mesh key={i} position={[x, y, 0.2]}>
                    <cylinderGeometry args={[0.18, 0.18, 0.05, 32]} />
                    <meshStandardMaterial color="#b91c1c" />
                  </mesh>
                )
              })}

              {/* Floating mini pizzas */}
              {[...Array(20)].map((_, i) => (
                <mesh
                  key={`mini-${i}`}
                  position={[
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 8,
                    (Math.random() - 0.5) * 4,
                  ]}
                  rotation={[Math.PI / 2, 0, Math.random() * Math.PI]}
                >
                  <cylinderGeometry args={[0.4, 0.4, 0.15, 32]} />
                  <meshStandardMaterial color="#fde047" />
                </mesh>
              ))}
            </Suspense>
            <OrbitControls autoRotate autoRotateSpeed={1} enableZoom={false} />
          </Canvas>
        </div>

        {/* Title */}
        <h2 className="relative z-10 text-4xl md:text-5xl font-extrabold text-center text-red-700 drop-shadow-lg py-10">
          🍕 Our Delicious Pizza Flavours
        </h2>

        {/* Pizza Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 pb-16">
          {pizzas.map((pizza, index) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="backdrop-blur-xl bg-white/70 border border-red-700 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-[1.02]"
            >
              <h3 className="text-2xl font-extrabold text-red-800 mb-2">{pizza.name}</h3>

              {/* Rating Stars */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < pizza.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {Object.entries(pizza.prices).map(([size, price]) => (
                <div key={size} className="flex items-center justify-between text-sm mb-3">
                  <span className="capitalize font-medium">{size}:</span>
                  <span className="font-semibold">{price ? `Rs. ${price}` : "-"}</span>
                  {price && (
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleOrder(pizza.name, size, price)}
                      className="ml-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-xs 
                        shadow-md shadow-green-400/50 hover:shadow-green-500/70 
                        relative overflow-hidden transition duration-300"
                    >
                      <span className="relative z-10">Order via WhatsApp</span>
                      <span className="absolute inset-0 bg-white/20 animate-pulse" />
                    </motion.button>
                  )}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}
