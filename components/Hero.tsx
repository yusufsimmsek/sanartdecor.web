"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import { useEffect, useState } from "react"

const heroImages = [
  "/herosec.jpg",
  "/herosec1.jpg",
  "/herosec2.jpg",
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (heroImages.length <= 1) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length)
    }, 3000) // 3 saniyede bir değişir

    return () => clearInterval(interval)
  }, [heroImages.length])

  const scrollToProducts = () => {
    const element = document.querySelector("#urunler")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="anasayfa"
      className="relative w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Images Carousel */}
      <div className="relative w-full mt-20 overflow-hidden">
        <motion.div
          className="flex"
          animate={{
            x: `-${currentIndex * (100 / heroImages.length)}%`,
          }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
          }}
          style={{
            width: `${heroImages.length * 100}%`,
          }}
        >
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="relative flex-shrink-0"
              style={{ width: `${100 / heroImages.length}%` }}
            >
              <img
                src={image}
                alt={`SanArt Decor Hero ${index + 1}`}
                className="w-full h-auto object-contain block"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white/95 pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pt-20">
        <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Sanatı Evinize Taşıyın
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md"
        >
          SanArt Decor ile her duvara estetik bir dokunuş
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            onClick={scrollToProducts}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl"
          >
            Ürünleri Keşfet
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-6 w-6 text-white drop-shadow-lg" />
        </motion.div>
      </motion.div>
    </section>
  )
}

