# SanArt Decor - Kurulum ve Çalıştırma Rehberi

## 🚀 Hızlı Başlangıç

### 1. Bağımlılıkları Yükle
```bash
npm install
```

### 2. Geliştirme Sunucusunu Başlat
```bash
npm run dev
```

Tarayıcıda **http://localhost:3000** adresini açın.

## 🔧 Yapılan Düzeltmeler

### CSS ve Stil Sorunları
- ✅ `globals.css`'deki `border-border` hatası düzeltildi
- ✅ Font importları Next.js optimizasyonuna taşındı
- ✅ Tailwind config'de font değişkenleri güncellendi

### Bileşen İyileştirmeleri
- ✅ Carousel bileşeninde useEffect bağımlılıkları düzeltildi
- ✅ Tüm import path'leri kontrol edildi ve doğrulandı

## 📋 Gereksinimler

- Node.js 18+ 
- npm veya yarn

## ⚠️ Sorun Giderme

### Port 3000 kullanımda ise:
```bash
npm run dev -- -p 3001
```

### Build hatası alıyorsanız:
```bash
# Cache'i temizle
rm -rf .next
npm run build
```

### Modül bulunamıyor hatası:
```bash
# node_modules'ı sil ve yeniden yükle
rm -rf node_modules package-lock.json
npm install
```

## 🎨 Proje Yapısı

```
SanArtDecor_web/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Ana layout
│   ├── page.tsx        # Ana sayfa
│   └── globals.css     # Global stiller
├── components/         # React bileşenleri
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Products.tsx
│   ├── Process.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ui/            # shadcn/ui bileşenleri
├── lib/               # Yardımcı fonksiyonlar
└── public/            # Statik dosyalar
```

## 📝 Notlar

- Bu site **yalnızca tanıtım amaçlıdır**
- Form gönderimi devre dışıdır
- Tüm görseller placeholder'dır (Unsplash)

