"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"

const products = [
  {
    id: 1,
    title: "Çerçeveli Sanat Tabloları",
    description:
      "Vintage çerçeveli, yüksek kaliteli pigment baskılı sanat tabloları. Her biri özenle seçilmiş eserler ve camlı çerçeveleme ile asmaya hazır.",
    image: "https://source.unsplash.com/600x800/?framed,art,print",
    details: {
      examples: [
        {
          title: "Botanik İllüstrasyonlar",
          description: "Klasik botanik çizimlerinden oluşan koleksiyon",
        },
        {
          title: "Vintage Posterler",
          description: "Retro ve nostaljik tasarımlar",
        },
        {
          title: "Soyut Kompozisyonlar",
          description: "Modern ve minimalist sanat eserleri",
        },
      ],
      materials: "Dokulu sanat kağıdı üzerine yüksek çözünürlüklü pigment baskı, camlı çerçeve, asma aparatı dahil.",
    },
  },
  {
    id: 2,
    title: "Tablo Setleri (Galeri Duvarı)",
    description:
      "Birbirini tamamlayan sanat eserlerinden oluşan setler. Evinizin her köşesine uyumlu, uyumlu bir galeri duvarı oluşturun.",
    image: "https://source.unsplash.com/600x800/?gallery,wall,art,set",
    details: {
      examples: [
        {
          title: "3'lü Set",
          description: "Üç uyumlu tablodan oluşan set",
        },
        {
          title: "5'li Set",
          description: "Daha geniş alanlar için beş parçalı koleksiyon",
        },
        {
          title: "Temalı Setler",
          description: "Botanik, minimal, vintage gibi temalı koleksiyonlar",
        },
      ],
      materials: "Aynı kalitede dokulu kağıt ve camlı çerçeveleme. Set halinde özel paketleme.",
    },
  },
  {
    id: 3,
    title: "Vintage Duvar Aynaları",
    description:
      "Dekoratif ve fonksiyonel vintage tarzı duvar aynaları. Her biri el işçiliği ile üretilmiş, özel tasarım çerçevelerle.",
    image: "https://source.unsplash.com/600x800/?vintage,mirror,decorative",
    details: {
      examples: [
        {
          title: "Yuvarlak Aynalar",
          description: "Klasik yuvarlak form, vintage çerçeve",
        },
        {
          title: "Dikdörtgen Aynalar",
          description: "Modern ve klasik arası dengeli tasarımlar",
        },
        {
          title: "Özel Tasarım",
          description: "Farklı boyut ve şekillerde özel üretim",
        },
      ],
      materials: "Yüksek kaliteli cam, vintage tarzı çerçeve, güvenli asma aparatı.",
    },
  },
]

export default function Products() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section id="urunler" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Ürün Kategorileri
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Her biri özenle seçilmiş ve üretilmiş, evinize estetik değer katacak
            koleksiyonlarımız
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300 bg-white">
                <div className="relative h-64 overflow-hidden rounded-t-2xl">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-110"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{product.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <Button
                    variant="outline"
                    onClick={() =>
                      setExpandedId(expandedId === product.id ? null : product.id)
                    }
                    className="mt-auto"
                  >
                    {expandedId === product.id ? (
                      <>
                        Detayları Gizle <ChevronUp className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Detayları Gör <ChevronDown className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  {expandedId === product.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6 space-y-6 pt-6 border-t border-gray-200"
                    >
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-primary mb-3">
                          Ürün Örnekleri
                        </h4>
                        <ul className="space-y-2">
                          {product.details.examples.map((example, idx) => (
                            <li key={idx} className="text-sm text-gray-600">
                              <span className="font-medium text-gray-800">
                                {example.title}:
                              </span>{" "}
                              {example.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-primary mb-3">
                          Malzeme Bilgisi
                        </h4>
                        <p className="text-sm text-gray-600">
                          {product.details.materials}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

