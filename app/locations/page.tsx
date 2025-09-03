"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "../../components/ui/card"
import { MapPin, Phone, Clock, Star } from "lucide-react"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

export default function LocationsPage() {
  const location = {
    name: "Roll n Roll - Jamshed Road (ML Plaza)",
    address: "ML Plaza, Jamshed Road, Karachi, Pakistan",
    phone: "+92 345 2503136",
    hours: "10:00 AM - 12:00 AM",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28953.128905734344!2d67.0422014!3d24.8829272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f0a7b12345%3A0x98765abc123def!2sRoll%20n%20Roll%20ML%20Plaza!5e0!3m2!1sen!2s!4v1756454453475!5m2!1sen!2s",
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card to-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10 animate-pulse" />
        <div className="container mx-auto text-center relative z-10">
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
            style={{
              background:
                "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--accent)))",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              opacity: 1,
              y: 0,
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            Visit Our Jamshed Road Branch
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground font-bold max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Your favorite fast food destination in Karachi. Fresh taste, cozy ambiance, and quick service – all in one place!
          </motion.p>
        </div>
      </section>

      {/* Facebook Video Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            className="relative overflow-hidden rounded-2xl shadow-xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-[9/16] w-full">
              <iframe
                src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1206349230918434%2F&show_text=false&width=267&t=0"
                width="100%"
                height="100%"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location Card */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden shadow-2xl border border-primary/20 rounded-3xl">
              <CardContent className="p-0">
                {/* Info */}
                <div className="p-8 bg-card">
                  <h3
                    className="text-3xl font-extrabold mb-6"
                    style={{
                      background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {location.name}
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-6 h-6 text-primary" />
                      <span className="text-lg">{location.address}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Phone className="w-6 h-6 text-secondary" />
                      <a
                        href={`tel:${location.phone}`}
                        className="text-lg hover:text-primary transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Clock className="w-6 h-6 text-accent" />
                      <span className="text-lg">{location.hours}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-6 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mt-2">Rated 5/5 by our happy customers!</p>
                </div>

                {/* Map */}
                <div className="aspect-video">
                  <iframe
                    src={location.mapSrc}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${location.name}`}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
      <Footer/>
    </div>
  )
}
