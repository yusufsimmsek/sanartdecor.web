"use client"

import Image from "next/image"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Image
                src="/logo.svg"
                alt="SanArt Decor Logo"
                width={400}
                height={140}
                className="h-32 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Sanatı evinize taşıyan butik marka
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("#hakkimizda")}
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  Hakkımızda
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#urunler")}
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  Ürünler
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#tasarim-sureci")}
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  Tasarım Süreci
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#iletisim")}
                  className="text-gray-300 hover:text-accent transition-colors"
                >
                  İletişim
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">İletişim</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Ankara, Türkiye</li>
              <li>
                <a
                  href="mailto:sanartdecorr@gmail.com"
                  className="hover:text-accent transition-colors"
                >
                  sanartdecorr@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/sanartdecor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  @sanartdecor
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 SanArt Decor. Bu site yalnızca tanıtım amaçlıdır.</p>
          <button
            onClick={scrollToTop}
            className="mt-4 text-accent hover:text-accent/80 transition-colors"
          >
            Yukarı Çık ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

