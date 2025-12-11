"use client"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="tr">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
          <div className="text-center">
            <h2 className="font-serif text-2xl font-bold text-primary mb-4">
              Kritik Hata
            </h2>
            <p className="text-muted-foreground mb-6">
              {error.message || "Uygulamada kritik bir hata oluştu"}
            </p>
            <button
              onClick={reset}
              className="rounded-2xl bg-primary px-6 py-3 text-primary-foreground shadow-md hover:shadow-lg transition-all"
            >
              Tekrar Dene
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}

