"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Carousel } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ayşe K.",
    comment:
      "Beklediğimden çok daha güzel, çok kaliteli ve özenli. Evimizin salonuna mükemmel uydu!",
    rating: 5,
  },
  {
    name: "Mehmet D.",
    comment:
      "Paketleme harikaydı, hediyeler için ayrıca teşekkür ederim. Çok memnun kaldık.",
    rating: 5,
  },
  {
    name: "Zeynep S.",
    comment:
      "Satıcı çok ilgiliydi, gönül rahatlığıyla tavsiye ederim. Ürünler gerçekten çok kaliteli.",
    rating: 5,
  },
  {
    name: "Can Y.",
    comment:
      "Galeri duvarı seti tam istediğim gibiydi. Her parça ayrı ayrı çok güzel, set halinde muhteşem görünüyor.",
    rating: 5,
  },
  {
    name: "Elif M.",
    comment:
      "Vintage ayna tam aradığım tarzdaydı. Kalitesi ve işçiliği harika, kesinlikle tekrar alacağım.",
    rating: 5,
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="yorumlar" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Müşteriler Ne Diyor?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            SanArt Decor ailesine katılan müşterilerimizin deneyimleri
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Carousel>
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="mx-4 md:mx-0">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-lg text-gray-600 italic mb-6 leading-relaxed">
                    &ldquo;{testimonial.comment}&rdquo;
                  </p>
                  <p className="font-semibold text-primary">
                    — {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </Carousel>
        </motion.div>
      </div>
    </section>
  )
}

