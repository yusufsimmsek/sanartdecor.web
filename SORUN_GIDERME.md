# Sorun Giderme Rehberi

## Adım Adım Kontrol

### 1. Terminal Kontrolü
Terminal penceresinde şu komutları çalıştırın:

```bash
# Tüm Node process'lerini durdur
taskkill /F /IM node.exe

# .next klasörünü sil
rmdir /s /q .next

# Projeyi başlat
npm run dev
```

### 2. Tarayıcı Kontrolü
- Tarayıcıyı tamamen kapatın
- Yeniden açın
- Hard refresh yapın: `Ctrl + Shift + R`
- **http://localhost:3000** adresini açın

### 3. Port Kontrolü
Eğer port 3000 kullanımda ise, Next.js otomatik olarak başka bir port kullanır.
Terminal çıktısında hangi portta çalıştığını kontrol edin.

### 4. Hata Mesajları
Terminal çıktısında şu hatalardan biri varsa:

**"Cannot find module"**
```bash
npm install
```

**"Port already in use"**
```bash
# Farklı port kullan
npm run dev -- -p 3001
```

**Build hatası**
```bash
# Cache temizle ve yeniden başlat
rmdir /s /q .next
npm run dev
```

### 5. Manuel Test
Eğer hala çalışmıyorsa, şu basit test sayfasını deneyin:

`app/page.tsx` dosyasını şu içerikle değiştirin:

```tsx
export default function Home() {
  return <div>Test</div>
}
```

Eğer bu çalışıyorsa, sorun bileşenlerde. Eğer çalışmıyorsa, Next.js yapılandırmasında sorun var.

