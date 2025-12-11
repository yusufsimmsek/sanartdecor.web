import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="text-center">
        <h2 className="font-serif text-4xl font-bold text-primary mb-4">
          404
        </h2>
        <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
          Sayfa Bulunamadı
        </h3>
        <p className="text-muted-foreground mb-8">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <Link href="/">
          <Button>Ana Sayfaya Dön</Button>
        </Link>
      </div>
    </div>
  )
}

