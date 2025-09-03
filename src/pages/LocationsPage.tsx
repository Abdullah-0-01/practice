"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "../../components/ui/card"
import { MapPin, Phone, Clock } from "lucide-react"
import Navbar from "../../components/Navbar"

export default function LocationsPage() {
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
              opacity: 1, y: 0,
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            initial={{ opacity: 0, y: 30 }}
          >
            Our Branches
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Visit us at any of our convenient locations for the best fast food experience!
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <Card className="p-6">
                <CardContent className="space-y-4">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <MapPin className="text-primary" />
                    Roll n Roll - Main Branch
                  </h3>
                  <div className="space-y-2">
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-secondary" />
                      +92 345 2503136
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-accent" />
                      Open 24/7
                    </p>
                  </div>
                  <div className="mt-6">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57910.219243908374!2d66.9752266745453!3d24.884719619150857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33fe7a818f7d5%3A0x2b2fa63484a9d206!2sRoll%20n%20Roll!5e0!3m2!1sen!2s!4v1756454453475!5m2!1sen!2s"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-6">
                <CardContent className="space-y-4">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <MapPin className="text-primary" />
                    Roll In Town - Gurumandir
                  </h3>
                  <div className="space-y-2">
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-secondary" />
                      +92 345 2503136
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-accent" />
                      Open 24/7
                    </p>
                  </div>
                  <div className="mt-6">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.508610957781!2d67.03910127618022!3d24.880627177916157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f0c872f5e89%3A0x1ed52d8d9246632!2sRoll%20In%20Town%20Gurumandir!5e0!3m2!1sen!2s!4v1756454603953!5m2!1sen!2s"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/roll%20n%20rolll.jpg-22OukoXVziImSRfUJiL5YIrFNaKzqW.jpeg"
              alt="Roll n Roll Restaurant Interior"
              className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
            />
            <p className="text-muted-foreground mt-4">
              Experience our warm and welcoming atmosphere at any of our locations
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
