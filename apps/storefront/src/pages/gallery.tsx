const Gallery = () => {
  const images = [
    "🖨️", "🖥️", "🎨", "⚫", "📐", "🏥", "🖱️", "💻",
    "🖨️", "🖥️", "🎨", "⚫", "📐", "🏥", "🖱️", "💻",
  ]

  return (
    <div className="min-h-screen pt-32">
      <section className="bg-gradient-to-l from-brand-800 to-brand-900 text-white py-20">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold">المعرض</h1>
          <p className="mt-4 text-lg text-brand-100 max-w-2xl">شاهد صور ماكيناتنا ومنتجاتنا</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="content-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((icon, i) => (
              <div key={i} className="aspect-square bg-neutral-50 rounded-xl border border-neutral-100 flex items-center justify-center text-6xl hover:bg-brand-50 hover:border-brand-200 transition-all cursor-pointer">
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
