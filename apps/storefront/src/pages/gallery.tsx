import { useTranslation } from "@/lib/i18n/context"

const Gallery = () => {
  const { t } = useTranslation()
  const images = [
    "🖨️", "🖥️", "🎨", "⚫", "📐", "🏥", "🖱️", "💻",
    "🖨️", "🖥️", "🎨", "⚫", "📐", "🏥", "🖱️", "💻",
  ]

  return (
    <div className="min-h-screen pt-32">
      <section className="bg-ink-0 text-white py-20">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold">{t.gallery.title}</h1>
          <p className="mt-4 text-lg text-brand-100 max-w-2xl">{t.gallery.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-surface-0">
        <div className="content-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((icon, i) => (
              <div key={i} className="aspect-square bg-surface-2 rounded-xl border border-border-100 flex items-center justify-center text-6xl hover:bg-surface-1 hover:border-brand-200 transition-all cursor-pointer">
                {icon}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery
