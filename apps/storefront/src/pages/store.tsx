import { useTranslation } from "@/lib/i18n/context"
import { catalogProducts, productCategories, formatPrice, WHATSAPP_NUMBER } from "@/lib/data/catalog"
import { useState } from "react"

const Store = () => {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filtered = selectedCategory
    ? catalogProducts.filter(p => p.category === selectedCategory)
    : catalogProducts

  return (
    <div className="min-h-screen pt-32 bg-neutral-50">
      <div className="content-container pb-16">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900">المنتجات</h1>
          <p className="text-neutral-600 mt-2">تصفح جميع ماكينات التصوير والطباعة لدينا</p>
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!selectedCategory ? "bg-brand-700 text-white" : "bg-white text-neutral-700 border border-neutral-200 hover:border-brand-300"}`}
          >
            الكل ({catalogProducts.length})
          </button>
          {productCategories.map((cat) => {
            const count = catalogProducts.filter(p => p.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat ? "bg-brand-700 text-white" : "bg-white text-neutral-700 border border-neutral-200 hover:border-brand-300"}`}
              >
                {cat} ({count})
              </button>
            )
          })}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-brand-300 hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="aspect-square bg-neutral-100 overflow-hidden flex items-center justify-center relative">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-500">🖨️</span>
                <span className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-1 rounded-full ${p.condition === "جديد" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                  {p.condition}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-neutral-900 text-sm leading-snug group-hover:text-brand-700 transition-colors">{p.name}</h3>
                <p className="text-xs text-neutral-500 mt-1">{p.model}</p>
                <div className="mt-auto pt-3">
                  {p.oldPrice && <span className="text-xs text-neutral-400 line-through ml-1">{formatPrice(p.oldPrice)}</span>}
                  <p className="text-brand-600 font-bold text-lg">{formatPrice(p.price)}</p>
                  <div className="flex gap-2 mt-2">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("أريد الاستفسار عن " + p.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#25D366] text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-[#1ebe5b] transition-colors"
                    >
                      واتساب
                    </a>
                    <a
                      href={`tel:${WHATSAPP_NUMBER}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-brand-700 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-brand-600 transition-colors"
                    >
                      اتصال
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Store
