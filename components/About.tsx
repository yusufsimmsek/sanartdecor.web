"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Quote } from "lucide-react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="hakkimizda"
      ref={ref}
      className="py-20 md:py-32 bg-white"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://source.unsplash.com/800x600/?workshop,atelier,art,decor)",
              }}
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              SanArt Decor'un Hikayesi
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                SanArt Decor, Ankara merkezli butik bir ev dekorasyon markasıdır.
                Amacımız, sanatı herkesin yaşam alanına taşımak ve her evi bir
                galeriye dönüştürmektir.
              </p>
              <p>
                El işçiliği ve yüksek kaliteli materyaller kullanarak, vintage
                çerçeveli sanat tabloları, galeri duvarı setleri ve dekoratif
                aynalar üretiyoruz. Her parça, özenle seçilmiş sanat eserleri ve
                titiz bir üretim sürecinden geçer.
              </p>
            </div>

            {/* Quote Component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 p-6 border-l-4 border-primary bg-gray-50 rounded-r-xl"
            >
              <div className="flex items-start gap-4">
                <Quote className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="italic text-gray-800 text-lg font-serif">
                  "Her anınıza renk katması dileğiyle, SanArt'la kalın."
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

