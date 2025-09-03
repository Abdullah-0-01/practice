"use client"

import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform, type PanInfo } from "framer-motion"
import { toast } from "react-toastify"

export default function InteractiveBurger() {
  const [isActive, setIsActive] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const constraintsRef = useRef<HTMLDivElement>(null)

  // Motion values for food items
  const burgerX = useMotionValue(0)
  const burgerY = useMotionValue(0)
  const friesX = useMotionValue(0)
  const friesY = useMotionValue(0)
  const coldDrinkX = useMotionValue(0)
  const coldDrinkY = useMotionValue(0)
  const pizzaX = useMotionValue(0)
  const pizzaY = useMotionValue(0)
  const hotDogX = useMotionValue(0)
  const hotDogY = useMotionValue(0)
  const iceCreamX = useMotionValue(0)
  const iceCreamY = useMotionValue(0)

  // Springs for each food item
  const burgerSprings = {
    rotateX: useSpring(useTransform(burgerY, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 }),
    rotateY: useSpring(useTransform(burgerX, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 }),
    scale: useSpring(1, { stiffness: 300, damping: 30 }),
  }

  const friesSprings = {
    rotateX: useSpring(useTransform(friesY, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 }),
    rotateY: useSpring(useTransform(friesX, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 }),
    scale: useSpring(1, { stiffness: 300, damping: 30 }),
  }

  const coldDrinkSprings = {
    rotateX: useSpring(useTransform(coldDrinkY, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 }),
    rotateY: useSpring(useTransform(coldDrinkX, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 }),
    scale: useSpring(1, { stiffness: 300, damping: 30 }),
  }

  const pizzaSprings = {
    rotateX: useSpring(useTransform(pizzaY, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 }),
    rotateY: useSpring(useTransform(pizzaX, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 }),
    scale: useSpring(1, { stiffness: 300, damping: 30 }),
  }

  const hotDogSprings = {
    rotateX: useSpring(useTransform(hotDogY, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 }),
    rotateY: useSpring(useTransform(hotDogX, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 }),
    scale: useSpring(1, { stiffness: 300, damping: 30 }),
  }

  const iceCreamSprings = {
    rotateX: useSpring(useTransform(iceCreamY, [-100, 100], [8, -8]), { stiffness: 300, damping: 30 }),
    rotateY: useSpring(useTransform(iceCreamX, [-100, 100], [-8, 8]), { stiffness: 300, damping: 30 }),
    scale: useSpring(1, { stiffness: 300, damping: 30 }),
  }

  const handleDragStart = (itemName: string) => {
    setIsDragging(true)
    setIsActive(true)
    toast.success(`Playing with ${itemName}! 🎮`, {
      position: "bottom-center",
      autoClose: 2000,
      hideProgressBar: true,
    })
  }

  const handleDragEnd = (x: any, y: any, info: PanInfo) => {
    setIsDragging(false)

    // Add some bounce physics when released
    const velocity = info.velocity
    const currentX = x.get()
    const currentY = y.get()

    // Apply momentum with spring physics
    x.set(currentX + velocity.x * 0.05)
    y.set(currentY + velocity.y * 0.05)

    // Gradually return to center with spring animation
    setTimeout(() => {
      x.set(0)
      y.set(0)
    }, 800)
  }

  const handleTap = (itemName: string, x: any, y: any, scale: any) => {
    if (!isDragging) {
      setIsActive(true)

      toast.info(`${itemName} is dancing! 💃`, {
        position: "bottom-center",
        autoClose: 1500,
        hideProgressBar: true,
      })

      // Playful bounce animation on tap
      scale.set(1.15)

      // Random wiggle effect
      const randomX = (Math.random() - 0.5) * 60
      const randomY = (Math.random() - 0.5) * 30

      x.set(randomX)
      y.set(randomY)

      // Return to normal after animation
      setTimeout(() => {
        scale.set(1)
        x.set(0)
        y.set(0)
        setIsActive(false)
      }, 1200)
    }
  }

  return (
    <section className="py-12 md:py-16 px-4 bg-gradient-to-t  overflow-hidden  from-[#EA3B32] via-[#F44C3D] to-yellow-400">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6 md:mb-8"
        >
          <h2 className="text-xl md:text-3xl lg:text-3xl font-black bg-gradient-to-r from-[#fcba04] via-[#a50104] to-[#590000] bg-clip-text text-transparent mb-3 md:mb-4 text-balance">
            Play with Our Food Items!
          </h2>
          <p className="text-white text-pretty  font-extrabold text-sm md:text-base px-4">
            Tap, drag, and play with our interactive food items. Each one has its own personality!
          </p>
        </motion.div>

        <div
          ref={constraintsRef}
          className="relative h-96 md:h-[500px] grid grid-cols-3 gap-4 md:gap-8 items-center justify-items-center touch-none select-none p-4"
        >
          {/* Burger */}
          <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            style={{
              x: burgerX,
              y: burgerY,
              rotateX: burgerSprings.rotateX,
              rotateY: burgerSprings.rotateY,
              scale: burgerSprings.scale,
              willChange: "transform",
            }}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={true}
            onDragStart={() => handleDragStart("Burger")}
            onDragEnd={(event, info) => handleDragEnd(burgerX, burgerY, info)}
            onTap={() => handleTap("Burger", burgerX, burgerY, burgerSprings.scale)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 1.1 }}
            animate={
              isActive
                ? {
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { duration: 0.5, ease: "easeInOut", delay: 0 },
                  }
                : {}
            }
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0 }}
            viewport={{ once: true }}
          >
            {/* Food Item Shadow */}
            <motion.div
              className="absolute inset-0 bg-black/15 rounded-full blur-lg"
              style={{
                scale: useTransform(burgerSprings.scale, [1, 1.2], [0.8, 1]),
                willChange: "transform",
              }}
            />

            {/* Food Item Emoji */}
            <motion.div
              className="text-4xl md:text-6xl lg:text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                willChange: "transform",
              }}
            >
              🍔
            </motion.div>

            {/* Item Name Label */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border whitespace-nowrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Burger
            </motion.div>

            {/* Sparkle Effects */}
            {isActive && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2 text-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.1, 0],
                    rotate: [0, 120, 240],
                  }}
                  transition={{ duration: 0.8, delay: 0 }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-2 text-base"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, -120, -240],
                  }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                >
                  💫
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Fries */}
          <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            style={{
              x: friesX,
              y: friesY,
              rotateX: friesSprings.rotateX,
              rotateY: friesSprings.rotateY,
              scale: friesSprings.scale,
              willChange: "transform",
            }}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={true}
            onDragStart={() => handleDragStart("Fries")}
            onDragEnd={(event, info) => handleDragEnd(friesX, friesY, info)}
            onTap={() => handleTap("Fries", friesX, friesY, friesSprings.scale)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 1.1 }}
            animate={
              isActive
                ? {
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { duration: 0.5, ease: "easeInOut", delay: 0.1 },
                  }
                : {}
            }
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {/* Food Item Shadow */}
            <motion.div
              className="absolute inset-0 bg-black/15 rounded-full blur-lg"
              style={{
                scale: useTransform(friesSprings.scale, [1, 1.2], [0.8, 1]),
                willChange: "transform",
              }}
            />

            {/* Food Item Emoji */}
            <motion.div
              className="text-4xl md:text-6xl lg:text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                willChange: "transform",
              }}
            >
              🍟
            </motion.div>

            {/* Item Name Label */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border whitespace-nowrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Fries
            </motion.div>

            {/* Sparkle Effects */}
            {isActive && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2 text-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.1, 0],
                    rotate: [0, 120, 240],
                  }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-2 text-base"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, -120, -240],
                  }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  💫
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Cold Drink */}
          <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            style={{
              x: coldDrinkX,
              y: coldDrinkY,
              rotateX: coldDrinkSprings.rotateX,
              rotateY: coldDrinkSprings.rotateY,
              scale: coldDrinkSprings.scale,
              willChange: "transform",
            }}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={true}
            onDragStart={() => handleDragStart("Cold Drink")}
            onDragEnd={(event, info) => handleDragEnd(coldDrinkX, coldDrinkY, info)}
            onTap={() => handleTap("Cold Drink", coldDrinkX, coldDrinkY, coldDrinkSprings.scale)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 1.1 }}
            animate={
              isActive
                ? {
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { duration: 0.5, ease: "easeInOut", delay: 0.2 },
                  }
                : {}
            }
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Food Item Shadow */}
            <motion.div
              className="absolute inset-0 bg-black/15 rounded-full blur-lg"
              style={{
                scale: useTransform(coldDrinkSprings.scale, [1, 1.2], [0.8, 1]),
                willChange: "transform",
              }}
            />

            {/* Food Item Emoji */}
            <motion.div
              className="text-4xl md:text-6xl lg:text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                willChange: "transform",
              }}
            >
              🥤
            </motion.div>

            {/* Item Name Label */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border whitespace-nowrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Cold Drink
            </motion.div>

            {/* Sparkle Effects */}
            {isActive && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2 text-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.1, 0],
                    rotate: [0, 120, 240],
                  }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-2 text-base"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, -120, -240],
                  }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  💫
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Pizza */}
          <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            style={{
              x: pizzaX,
              y: pizzaY,
              rotateX: pizzaSprings.rotateX,
              rotateY: pizzaSprings.rotateY,
              scale: pizzaSprings.scale,
              willChange: "transform",
            }}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={true}
            onDragStart={() => handleDragStart("Pizza")}
            onDragEnd={(event, info) => handleDragEnd(pizzaX, pizzaY, info)}
            onTap={() => handleTap("Pizza", pizzaX, pizzaY, pizzaSprings.scale)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 1.1 }}
            animate={
              isActive
                ? {
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { duration: 0.5, ease: "easeInOut", delay: 0.3 },
                  }
                : {}
            }
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* Food Item Shadow */}
            <motion.div
              className="absolute inset-0 bg-black/15 rounded-full blur-lg"
              style={{
                scale: useTransform(pizzaSprings.scale, [1, 1.2], [0.8, 1]),
                willChange: "transform",
              }}
            />

            {/* Food Item Emoji */}
            <motion.div
              className="text-4xl md:text-6xl lg:text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                willChange: "transform",
              }}
            >
              🍕
            </motion.div>

            {/* Item Name Label */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border whitespace-nowrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Pizza
            </motion.div>

            {/* Sparkle Effects */}
            {isActive && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2 text-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.1, 0],
                    rotate: [0, 120, 240],
                  }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-2 text-base"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, -120, -240],
                  }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  💫
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Hot Dog */}
          <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            style={{
              x: hotDogX,
              y: hotDogY,
              rotateX: hotDogSprings.rotateX,
              rotateY: hotDogSprings.rotateY,
              scale: hotDogSprings.scale,
              willChange: "transform",
            }}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={true}
            onDragStart={() => handleDragStart("Hot Dog")}
            onDragEnd={(event, info) => handleDragEnd(hotDogX, hotDogY, info)}
            onTap={() => handleTap("Hot Dog", hotDogX, hotDogY, hotDogSprings.scale)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 1.1 }}
            animate={
              isActive
                ? {
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { duration: 0.5, ease: "easeInOut", delay: 0.4 },
                  }
                : {}
            }
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Food Item Shadow */}
            <motion.div
              className="absolute inset-0 bg-black/15 rounded-full blur-lg"
              style={{
                scale: useTransform(hotDogSprings.scale, [1, 1.2], [0.8, 1]),
                willChange: "transform",
              }}
            />

            {/* Food Item Emoji */}
            <motion.div
              className="text-4xl md:text-6xl lg:text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                willChange: "transform",
              }}
            >
              🌭
            </motion.div>

            {/* Item Name Label */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border whitespace-nowrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Hot Dog
            </motion.div>

            {/* Sparkle Effects */}
            {isActive && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2 text-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.1, 0],
                    rotate: [0, 120, 240],
                  }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-2 text-base"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, -120, -240],
                  }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  💫
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Ice Cream */}
          <motion.div
            className="relative cursor-grab active:cursor-grabbing"
            style={{
              x: iceCreamX,
              y: iceCreamY,
              rotateX: iceCreamSprings.rotateX,
              rotateY: iceCreamSprings.rotateY,
              scale: iceCreamSprings.scale,
              willChange: "transform",
            }}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={true}
            onDragStart={() => handleDragStart("Ice Cream")}
            onDragEnd={(event, info) => handleDragEnd(iceCreamX, iceCreamY, info)}
            onTap={() => handleTap("Ice Cream", iceCreamX, iceCreamY, iceCreamSprings.scale)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 1.1 }}
            animate={
              isActive
                ? {
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { duration: 0.5, ease: "easeInOut", delay: 0.5 },
                  }
                : {}
            }
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {/* Food Item Shadow */}
            <motion.div
              className="absolute inset-0 bg-black/15 rounded-full blur-lg"
              style={{
                scale: useTransform(iceCreamSprings.scale, [1, 1.2], [0.8, 1]),
                willChange: "transform",
              }}
            />

            {/* Food Item Emoji */}
            <motion.div
              className="text-4xl md:text-6xl lg:text-7xl relative z-10"
              style={{
                filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                willChange: "transform",
              }}
            >
              🧊
            </motion.div>

            {/* Item Name Label */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full border border-border whitespace-nowrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Ice Cream
            </motion.div>

            {/* Sparkle Effects */}
            {isActive && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2 text-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.1, 0],
                    rotate: [0, 120, 240],
                  }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  ✨
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-2 text-base"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, -120, -240],
                  }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  💫
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Instruction Text */}
          <motion.div
            className="absolute bottom-2 md:bottom-4 left-1/2 transform -translate-x-1/2 col-span-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: isDragging ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-xs md:text-sm text-muted-foreground bg-card/90 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full border border-border">
              {isActive ? "Keep playing with the food! 🎮" : "Tap or drag any food item! 👆"}
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-6 md:mt-8 grid grid-cols-3 gap-3 md:gap-4 max-w-lg md:max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-card/50 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-border">
            <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-[#fcba04] to-[#a50104] bg-clip-text text-transparent">
              6
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Food Items</div>
          </div>
          <div className="bg-card/50 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-border">
            <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-[#a50104] to-[#590000] bg-clip-text text-transparent">
              100%
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Fun Guaranteed</div>
          </div>
          <div className="bg-card/50 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-border">
            <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-[#590000] to-[#fcba04] bg-clip-text text-transparent">
              ∞
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Playability</div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="mt-8 md:mt-12 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-base md:text-lg  mb-4 text-pretty font-extrabold text-white">
            Had fun playing with our food? Now order the real deal and taste the difference!
          </p>
          <motion.button
            className="bg-gradient-to-r from-[#fcba04] to-[#a50104] hover:from-[#a50104] hover:to-[#590000] text-white px-6 md:px-8 py-3 rounded-full font-semibold transition-all duration-200 touch-manipulation shadow-lg"
            style={{ minHeight: "48px" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const phoneNumber = "+923112588004"
              const message =
                "Hello! I just played with your interactive food items and now I want to order some real food! 🍔🍟🥤"
              const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
              window.open(whatsappUrl, "_blank")

              toast.success("Opening WhatsApp to place your order! 📱", {
                position: "bottom-center",
                autoClose: 3000,
              })
            }}
          >
            Order Real Food Now!
          </motion.button>
        </motion.div>
        
      </div>
    </section>
  )
}
