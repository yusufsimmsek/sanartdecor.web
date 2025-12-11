"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Search,
  Printer,
  Frame,
  CheckCircle,
  Package,
} from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Sanat Eserinin Seçilmesi",
    description:
      "Geniş sanat arşivimizden eser seçimi ve dijital düzenleme süreci",
  },
  {
    icon: Printer,
    title: "Yüksek Kaliteli Pigment Baskı",
    description: "Dokulu sanat kağıdı üzerine profesyonel pigment baskı",
  },
  {
    icon: Frame,
    title: "Camlı Çerçeveleme",
    description: "Özenle seçilmiş çerçevelerle camlı montaj, asmaya hazır hale getirme",
  },
  {
    icon: CheckCircle,
    title: "Kalite Kontrol ve Detay Denetimi",
    description: "Her parça için titiz kalite kontrolü ve son kontroller",
  },
  {
    icon: Package,
    title: "Özenli Paketleme",
    description: "Güvenli ve estetik paketleme, kargoya hazır hale getirme",
  },
]

export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="tasarim-sureci"
      ref={ref}
      className="py-20 md:py-32 bg-gray-50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Bir SanArt Parçası Nasıl Hazırlanır?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Her ürünümüz, beş aşamalı titiz bir süreçten geçer
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent/50 hidden md:block" />

            {/* Steps */}
            <div className="space-y-12">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={
                      isInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -50 }
                    }
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="relative flex items-start gap-6"
                  >
                    {/* Icon Circle */}
                    <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-semibold text-accent">
                          Adım {index + 1}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-primary mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

