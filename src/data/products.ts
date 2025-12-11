export type Product = {
  id: string
  name: string
  subtitle?: string
  image: string // public path (e.g. "/images/x.jpg") or full URL
  ikasUrl: string // İkas product link
}

export const products: Product[] = [
  {
    id: "vintage-kahve-140x90",
    name: "Yağlı Boya Tablo Seti – Vintage Kahve",
    subtitle: "8 parçalı çerçeveli tablo seti, retro ve sanatsal dekor",
    image:
      "https://cdn.myikas.com/images/e8c06c7c-7197-411a-bd24-b8505e4f837b/93d69d99-9d6c-4311-aecb-396ee47a25f2/1080/17.webp",
    ikasUrl:
      "https://sanartdecor.ikas.shop/yagli-boya-tablo-seti--vintage-tablo--8-parca-cerceveli-tablo--sanatsal-dekor--retro-tablolar-1-2-1?Renk=vintage-kahve&Boyut%2FEbat=140-x-90",
  },
  // Aşağıdaki ürünler örnek/placeholder — sonradan düzenleyebilirsin
  {
    id: "galeri-duvari-seti-5li",
    name: "Galeri Duvarı Seti – 5 Parça",
    subtitle: "Minimal & modern kombin, salon ve antre için ideal",
    image: "/images/products/galeri-duvari-5li.jpg",
    ikasUrl: "https://sanartdecor.ikas.shop/",
  },
  {
    id: "vintage-cerceveli-3lu",
    name: "Vintage Çerçeveli Tablo – 3'lü Set",
    subtitle: "Klasik dokunuş, sıcak tonlarla uyumlu",
    image: "/images/products/vintage-3lu.jpg",
    ikasUrl: "https://sanartdecor.ikas.shop/",
  },
  {
    id: "ayna-oval",
    name: "Dekoratif Ayna – Oval",
    subtitle: "Giriş ve yatak odası için zarif bir tamamlayıcı",
    image: "/images/products/ayna-oval.jpg",
    ikasUrl: "https://sanartdecor.ikas.shop/",
  },
  {
    id: "poster-seti-retro",
    name: "Poster Seti – Retro",
    subtitle: "Retro temalı seçki, çerçevesiz/çerçeveli seçenek",
    image: "/images/products/poster-retro.jpg",
    ikasUrl: "https://sanartdecor.ikas.shop/",
  },
]


