"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"

const aboutImages = [
  "/ABOUT1.jpg",
  "/ABOUT2.jpg",
  "/about3.jpg",
  "/about5.jpg",
  "/about6.jpg",
  "/about7.jpg",
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [disableTransition, setDisableTransition] = useState(false)

  // Clone first slide to the end for seamless wrap without visible "jump".
  const slides = [...aboutImages, aboutImages[0]].filter(Boolean) as string[]

  useEffect(() => {
    if (!isInView) return
    if (aboutImages.length <= 1) return

    // First image stays visible for 4 seconds, then advances one-by-one.
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1)
    }, 4000)

    return () => clearInterval(interval)
  }, [isInView])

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
            className="relative rounded-3xl bg-white/70 backdrop-blur-md ring-1 ring-black/5 shadow-sm p-2 md:p-3"
          >
            <div className="overflow-hidden rounded-2xl bg-white">
              <motion.div
                className="flex h-[320px] md:h-[420px] lg:h-[520px] transform-gpu will-change-transform"
                animate={isInView ? { x: `-${currentIndex * 100}%` } : { x: "0%" }}
                transition={
                  disableTransition
                    ? { duration: 0 }
                    : { duration: 0.8, ease: "easeInOut", type: "tween" }
                }
                onAnimationComplete={() => {
                  // If we've moved to the cloned last slide, instantly jump back to real first slide.
                  if (currentIndex === aboutImages.length) {
                    setDisableTransition(true)
                    setCurrentIndex(0)
                    // Re-enable transition on next paint.
                    requestAnimationFrame(() => setDisableTransition(false))
                  }
                }}
              >
                {slides.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="relative min-w-full h-full flex items-center justify-center bg-white"
                  >
                    <img
                      src={src}
                      alt={`SanArt Decor Hakkımızda Görsel ${idx + 1}`}
                      className="w-full h-full object-contain block"
                      loading={idx < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              SanArt Decor&apos;un Hikayesi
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
                  &quot;Her anınıza renk katması dileğiyle, SanArt&apos;la kalın.&quot;
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

