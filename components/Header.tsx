"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"

const navItems = [
  { label: "Anasayfa", href: "#anasayfa" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Ürünler", href: "#urunler" },
  { label: "Tasarım Süreci", href: "#tasarim-sureci" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        "bg-white/98 backdrop-blur-md shadow-lg border-b border-gray-100"
      )}
    >
      <nav className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between relative h-16 md:h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer flex items-center justify-center h-full overflow-hidden"
            onClick={() => scrollToSection("#anasayfa")}
          >
            <Image
              src="/logo.png"
              alt="SanArt Decor Logo"
              width={900}
              height={300}
              className="h-[250%] md:h-[300%] w-auto object-cover object-center"
              priority
            />
          </motion.div>
          
          <div className="hidden md:flex items-center gap-6 lg:gap-8 relative z-10">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium text-gray-700 hover:text-accent transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary relative z-10">
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </motion.header>
  )
}

