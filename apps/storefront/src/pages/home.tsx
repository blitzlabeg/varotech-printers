import { useLocation, useLoaderData, Link } from "@tanstack/react-router"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import { useProducts } from "@/lib/hooks/use-products"
import { useCategories } from "@/lib/hooks/use-categories"
import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"

const categoriesIcons = [
  "🖨️", "🖥️", "🎨", "⚫", "📐", "🏥", "🖱️", "💻"
]

const Home = () => {
  const location = useLocation()
  const { region } = useLoaderData({ from: "/$countryCode/" })
  const countryCode = getCountryCodeFromPath(location.pathname) || "us"
  const { t } = useTranslation()

  const { data: productsData } = useProducts({
    region_id: region?.id,
    query_params: {
      limit: 12,
      fields: "id,title,handle,thumbnail,*images,*variants,*variants.calculated_price",
    },
  })

  const { data: categories } = useCategories({
    fields: "id,name,handle,parent_category_id",
    queryParams: { parent_category_id: "null", limit: 12 },
  })

  return (
    <div className="flex flex-col">
      {/* ===== HERO ===== */}
      <section className="relative bg-gradient-to-l from-brand-800 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.2),transparent_60%)]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="content-container relative z-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
              {t.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-[1.1]">
              {t.hero.title1}
              <br />
              <span className="text-brand-300">{t.hero.title2}</span>
            </h1>
            <p className="mt-6 text-lg text-brand-100 max-w-xl leading-relaxed">
              {t.hero.description}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/$countryCode/store"
                params={{ countryCode }}
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-700 px-8 py-4 rounded-lg font-semibold hover:bg-brand-50 transition-colors"
              >
                {t.hero.cta1} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </Link>
              <a
                href={`/${countryCode}/contact`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                {t.hero.cta2}
              </a>
            </div>
            {/* Trust stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[["+500", "ماكينة"], ["+1000", "عميل"], ["24/7", "دعم فني"]].map(([v, l]) => (
                <div key={l} className="text-center bg-white/5 border border-white/10 rounded-xl py-3">
                  <div className="text-xl font-bold">{v}</div>
                  <div className="text-xs text-brand-200 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Hero image */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-[400px] h-[400px]">
              <div className="absolute inset-0 rounded-full bg-white/5 border border-white/10 animate-pulse" />
              <div className="absolute inset-8 rounded-full bg-white/5 border border-white/10" />
              <div className="absolute inset-0 flex items-center justify-center text-8xl">
                🖨️
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-16 bg-white">
        <div className="content-container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">{t.home.categories}</h2>
            <Link to="/$countryCode/store" params={{ countryCode }} className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
              {t.common.viewAll} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories?.map((cat, i) => (
              <Link
                key={cat.id}
                to="/$countryCode/categories/$handle"
                params={{ countryCode, handle: cat.handle }}
                className="group flex flex-col items-center justify-center p-6 rounded-xl border border-neutral-200 bg-white hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300 text-center"
              >
                <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {categoriesIcons[i % categoriesIcons.length]}
                </span>
                <span className="text-sm font-medium text-neutral-800 group-hover:text-brand-700 transition-colors">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      {productsData?.pages?.[0]?.products && productsData.pages[0].products.length > 0 && (
        <section className="py-16 bg-neutral-50">
          <div className="content-container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">{t.home.featured}</h2>
              <Link to="/$countryCode/store" params={{ countryCode }} className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
                {t.common.viewAll} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {productsData.pages[0].products.map((product: any) => (
                <Link
                  key={product.id}
                  to="/$countryCode/products/$handle"
                  params={{ countryCode, handle: product.handle }}
                  className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-brand-300 hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-square bg-neutral-100 overflow-hidden">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-5xl">🖨️</div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-neutral-900 text-sm line-clamp-2 group-hover:text-brand-700 transition-colors">{product.title}</h3>
                    {product.variants?.[0]?.calculated_price && (
                      <p className="mt-2 text-brand-600 font-bold">
                        {product.variants[0].calculated_price.calculated_amount.toLocaleString("ar-EG")} ج.م
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== WHY US ===== */}
      <section className="py-16 bg-white">
        <div className="content-container">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-8 text-center">{t.home.whyUs}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: "🏆", title: t.home.why1Title, desc: t.home.why1Desc },
              { icon: "💰", title: t.home.why2Title, desc: t.home.why2Desc },
              { icon: "🔧", title: t.home.why3Title, desc: t.home.why3Desc },
              { icon: "✅", title: t.home.why4Title, desc: t.home.why4Desc },
            ].map((f) => (
              <div key={f.title} className="text-center p-6 rounded-xl border border-neutral-100 bg-neutral-50 hover:bg-white hover:shadow-lg transition-all duration-300">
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
            <h2 className="text-2xl md:text-3xl font-display font-bold">{t.home.contactNow}</h2>
            <p className="text-brand-100 mt-2">+201101017272</p>
          </div>
          <a
            href={`/${countryCode}/contact`}
            className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-4 rounded-lg font-semibold hover:bg-brand-50 transition-colors"
          >
            {t.nav.contact} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
          </a>
        </div>
      </section>
    </div>
  )
}

export default Home
