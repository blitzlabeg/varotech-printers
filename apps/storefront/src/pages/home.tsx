import { Link, useParams } from "@tanstack/react-router"
import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"
import { catalogProducts, productCategories, sparePartsCategories, inkCategories, articles, news, formatPrice, WHATSAPP_NUMBER } from "@/lib/data/catalog"

const categoryIcons = ["⚫", "🎨", "🖨️", "⚫", "📐", "🎨", "🖨️", "🏥", "🖱️", "✂️", "🖨️", "💻", "❄️"]

const Home = () => {
  const { t } = useTranslation()
  const { countryCode = "eg" } = useParams({ from: "/$countryCode/" })

  const featured = catalogProducts.slice(0, 12)
  const latest = catalogProducts.slice(12)

  return (
    <div className="flex flex-col">
      {/* ===== HERO ===== */}
      <section className="relative bg-gradient-to-l from-brand-800 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.2),transparent_60%)]" />
        <div className="content-container relative z-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
              بيع وصيانة ماكينات التصوير والطباعة
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-[1.1]">
              ماكينات تصوير وطباعة
              <br />
              <span className="text-brand-300">بأفضل الأسعار</span>
            </h1>
            <p className="mt-6 text-lg text-brand-100 max-w-xl leading-relaxed">
              متخصصون في بيع وصيانة ماكينات تصوير المستندات والطابعات الديجيتال وماكينات اللوحات الهندسية بأحدث التقنيات.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#products" className="inline-flex items-center justify-center gap-2 bg-white text-brand-700 px-8 py-4 rounded-lg font-semibold hover:bg-brand-50 transition-colors">
                تصفح المنتجات <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                طلب سعر عبر واتساب
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[["+500", "ماكينة"], ["+1000", "عميل"], ["24/7", "دعم فني"]].map(([v, l]) => (
                <div key={l} className="text-center bg-white/5 border border-white/10 rounded-xl py-3">
                  <div className="text-xl font-bold">{v}</div>
                  <div className="text-xs text-brand-200 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="relative w-[400px] h-[400px]">
              <div className="absolute inset-0 rounded-full bg-white/5 border border-white/10 animate-pulse" />
              <div className="absolute inset-8 rounded-full bg-white/5 border border-white/10" />
              <div className="absolute inset-0 flex items-center justify-center text-8xl">🖨️</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section id="products" className="py-16 bg-white">
        <div className="content-container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">المنتجات المميزة</h2>
            <Link to="/$countryCode/store" params={{ countryCode }} className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
              عرض الكل <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((p) => (
              <ProductCard key={p.id} p={p} countryCode={countryCode} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== LATEST PRODUCTS ===== */}
      <section className="py-16 bg-neutral-50">
        <div className="content-container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">أحدث المنتجات</h2>
            <Link to="/$countryCode/store" params={{ countryCode }} className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
              عرض الكل <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {latest.map((p) => (
              <ProductCard key={p.id} p={p} countryCode={countryCode} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-16 bg-white">
        <div className="content-container">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-8 text-center">الأقسام</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {productCategories.map((cat, i) => (
              <Link key={cat} to="/$countryCode/store" params={{ countryCode }} className="group flex items-center gap-3 p-4 rounded-xl border border-neutral-200 hover:border-brand-300 hover:shadow-lg transition-all">
                <span className="text-2xl">{categoryIcons[i % categoryIcons.length]}</span>
                <span className="text-sm font-medium text-neutral-800 group-hover:text-brand-700">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SPARE PARTS + INKS ===== */}
      <section className="py-16 bg-neutral-50">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-display font-bold text-neutral-900 mb-4">قطع غيار</h3>
            <div className="space-y-2">
              {sparePartsCategories.map((c) => (
                <Link key={c} to="/$countryCode/store" params={{ countryCode }} className="flex items-center justify-between p-3 rounded-lg bg-white border border-neutral-100 hover:border-brand-200 hover:text-brand-700 transition-all">
                  <span className="text-sm text-neutral-700">{c}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 text-neutral-400" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-neutral-900 mb-4">أحبار</h3>
            <div className="space-y-2">
              {inkCategories.map((c) => (
                <Link key={c} to="/$countryCode/store" params={{ countryCode }} className="flex items-center justify-between p-3 rounded-lg bg-white border border-neutral-100 hover:border-brand-200 hover:text-brand-700 transition-all">
                  <span className="text-sm text-neutral-700">{c}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 text-neutral-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARTICLES + NEWS ===== */}
      <section className="py-16 bg-white">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-display font-bold text-neutral-900 mb-4">مقالات و عروض</h3>
            <div className="space-y-3">
              {articles.map((a) => (
                <div key={a.title} className="p-4 rounded-lg border border-neutral-100 bg-neutral-50 hover:border-brand-200 transition-all cursor-pointer">
                  <div className="text-xs text-brand-600 font-medium mb-1">{a.date}</div>
                  <p className="text-sm font-medium text-neutral-800">{a.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-neutral-900 mb-4">أخبارنا</h3>
            <div className="space-y-3">
              {news.map((n) => (
                <div key={n.title} className="p-4 rounded-lg border border-neutral-100 bg-neutral-50 hover:border-brand-200 transition-all cursor-pointer">
                  <div className="text-xs text-brand-600 font-medium mb-1">{n.date}</div>
                  <p className="text-sm font-medium text-neutral-800">{n.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section className="py-16 bg-neutral-50">
        <div className="content-container">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-8 text-center">لماذا تختارنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: "🏆", title: "خبرة واسعة", desc: "سنوات من الخبرة في مجال ماكينات التصوير والطباعة" },
              { icon: "💰", title: "أسعار منافسة", desc: "أفضل الأسعار في السوق المصري" },
              { icon: "🔧", title: "دعم فني متكامل", desc: "خدمة ما بعد البيع وصيانة دورية" },
              { icon: "✅", title: "ضمان حقيقي", desc: "ضمان على جميع الماكينات" },
            ].map((f) => (
              <div key={f.title} className="text-center p-6 rounded-xl bg-white border border-neutral-100 hover:shadow-lg transition-all">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-neutral-900 mb-2">{f.title}</h3>
                <p className="text-sm text-neutral-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-brand-700 text-white">
        <div className="content-container flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">اتصل بنا الآن</h2>
            <p className="text-brand-100 mt-2">+201101017272</p>
          </div>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1ebe5b] transition-colors">
            تواصل عبر واتساب
          </a>
        </div>
      </section>
    </div>
  )
}

function ProductCard({ p, countryCode }: { p: any; countryCode: string }) {
  return (
    <div className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-brand-300 hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="aspect-square bg-neutral-100 overflow-hidden flex items-center justify-center">
        <span className="text-6xl group-hover:scale-110 transition-transform duration-500">🖨️</span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-neutral-900 text-sm leading-snug group-hover:text-brand-700 transition-colors">{p.name}</h3>
        <p className="text-xs text-neutral-500 mt-1">{p.model}</p>
        <div className="mt-auto pt-3">
          {p.oldPrice && <span className="text-xs text-neutral-400 line-through ml-1">{formatPrice(p.oldPrice)}</span>}
          <p className="text-brand-600 font-bold text-lg">{formatPrice(p.price)}</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("أريد الاستفسار عن " + p.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-brand-700 text-white px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors"
          >
            طلب سعر
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home
