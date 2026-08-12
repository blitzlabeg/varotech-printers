import { useLoaderData, Link } from "@tanstack/react-router"
import { useProducts } from "@/lib/hooks/use-products"
import { useCategories } from "@/lib/hooks/use-categories"
import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"
import { WHATSAPP_NUMBER } from "@/lib/data/catalog"

const brands = ["XEROX", "RICOH", "CANON", "KONICA MINOLTA", "HP", "OCÉ", "KYOCERA", "SHARP"]

const Home = () => {
  const { region } = useLoaderData({ from: "/$countryCode/" })
  const { t } = useTranslation()
  const cc = region?.countries?.[0]?.iso_2 || "eg"

  const { data: categories } = useCategories({
    fields: "id,name,handle",
    queryParams: { parent_category_id: "null", limit: 8 },
  })

  const { data: productsData } = useProducts({
    region_id: region?.id,
    query_params: { limit: 8, fields: "id,title,handle,thumbnail,*variants,*variants.calculated_price" },
  })

  const products = productsData?.pages?.[0]?.products || []

  return (
    <div className="flex flex-col bg-white">
      {/* ============ HERO ============ */}
      <section className="relative bg-ink-0 text-white overflow-hidden">
        {/* subtle grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-500/20 blur-[120px]" />

        <div className="content-container relative z-10 pt-40 pb-20 md:pt-48 md:pb-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 mb-10">
              <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-300">Copiers • Printers • Plotters</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black leading-[0.95] tracking-tight">
              ماكينات تصوير
              <br />
              <span className="text-brand-400">وطباعة</span> بثقة
              <br />
              <span className="text-neutral-500">الصناعة.</span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-neutral-400 max-w-xl leading-relaxed">
              موردون معتمدون لماكينات تصوير المستندات والطباعة الديجيتال ولوحات الهندسية — جديدة واستيراد — مع ضمان وصيانة حقيقية.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/$countryCode/store"
                params={{ countryCode: cc }}
                className="group inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white px-9 py-4 rounded-full font-semibold transition-all"
              >
                تصفح المنتجات <ArrowRight className="w-5 h-5 rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-neutral-700 hover:border-neutral-500 text-white px-9 py-4 rounded-full font-semibold transition-colors"
              >
                اطلب سعر
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 max-w-2xl gap-6 border-t border-neutral-800 pt-8">
            {[
              ["+500", "ماكينة مباعة"],
              ["+1000", "عميل موثوق"],
              ["24/7", "دعم فني"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="font-mono text-3xl md:text-4xl font-bold text-white">{v}</div>
                <div className="text-sm text-neutral-500 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Brands marquee */}
        <div className="border-t border-neutral-800 bg-ink-1 py-6 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee" style={{ width: 'max-content' }}>
            {[...brands, ...brands].map((b, i) => (
              <span key={i} className="mx-8 font-display text-xl font-bold text-neutral-600 hover:text-neutral-300 transition-colors">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES (bento) ============ */}
      {categories && categories.length > 0 && (
        <section className="py-24 bg-white">
          <div className="content-container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-600 mb-3 block">01 — الأقسام</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-ink-0 tracking-tight">
                  كل ما يحتاجه<br />مكتبك الصناعي.
                </h2>
              </div>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-ink-0 transition-colors">
                عرض كل الأقسام <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat, i) => (
                <Link
                  key={cat.id}
                  to="/$countryCode/categories/$handle"
                  params={{ countryCode: cc, handle: cat.handle }}
                  className={`group relative rounded-2xl overflow-hidden border border-border-1 hover:border-ink-0 transition-all duration-300 ${
                    i === 0 ? 'lg:col-span-2 lg:row-span-2 bg-ink-0 text-white' : 'bg-surface-1'
                  }`}
                >
                  <div className={`p-7 ${i === 0 ? 'h-full flex flex-col justify-end min-h-[280px]' : ''}`}>
                    <span className={`font-mono text-xs ${i === 0 ? 'text-neutral-500' : 'text-neutral-400'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className={`mt-3 text-xl font-bold ${i === 0 ? 'text-2xl md:text-3xl text-white' : 'text-ink-0 group-hover:text-brand-600 transition-colors'}`}>
                      {cat.name}
                    </h3>
                    {i === 0 && (
                      <span className="mt-4 inline-flex items-center gap-2 text-brand-400 font-medium">
                        تصفح القسم <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ FEATURED PRODUCTS ============ */}
      {products.length > 0 && (
        <section className="py-24 bg-surface-1 border-y border-border-1">
          <div className="content-container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-600 mb-3 block">02 — المنتجات</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-ink-0 tracking-tight">
                  مختارات من المخزن.
                </h2>
              </div>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-ink-0 transition-colors">
                كل المنتجات <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((product: any) => (
                <Link
                  key={product.id}
                  to="/$countryCode/products/$handle"
                  params={{ countryCode: cc, handle: product.handle }}
                  className="group bg-white rounded-2xl overflow-hidden border border-border-1 hover:border-ink-0 hover:shadow-xl hover:shadow-ink-0/5 transition-all duration-300"
                >
                  <div className="aspect-[4/3] bg-surface-2 overflow-hidden flex items-center justify-center relative">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    ) : (
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-500">🖨️</span>
                    )}
                    {product.variants?.[0]?.calculated_price && (
                      <span className="absolute bottom-3 right-3 bg-ink-0 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        {product.variants[0].calculated_price.calculated_amount.toLocaleString("ar-EG")} ج.م
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink-0 leading-snug group-hover:text-brand-600 transition-colors">{product.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ WHY US (numbered) ============ */}
      <section className="py-24 bg-white">
        <div className="content-container">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-600 mb-3 block">03 — لماذا نحن</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-ink-0 tracking-tight mb-14">
            هندسة الثقة.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-1 overflow-hidden rounded-2xl border border-border-1">
            {[
              { n: "01", title: "خبرة ميدانية", desc: "سنوات من العمل في ماكينات التصوير والطباعة الصناعية." },
              { n: "02", title: "ضمان حقيقي", desc: "ضمان موثق على كل ماكينة نبيعها." },
              { n: "03", title: "صيانة متكاملة", desc: "فريق دعم فني وصيانة دورية على مدار الساعة." },
              { n: "04", title: "أسعار المصنع", desc: "أسعار تنافسية مباشرة بدون وسطاء." },
            ].map((f) => (
              <div key={f.n} className="bg-white p-8 hover:bg-ink-0 hover:text-white transition-colors duration-300 group">
                <span className="font-mono text-sm text-brand-600 group-hover:text-brand-400">{f.n}</span>
                <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-neutral-500 group-hover:text-neutral-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-24 bg-ink-0 text-white relative overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-brand-500/10 blur-[100px]" />
        <div className="content-container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight">
            جاهز تطور مكتبك؟
          </h2>
          <p className="mt-5 text-lg text-neutral-400 max-w-xl mx-auto">
            تحدث مع فريقنا عن احتياجك — نرشح لك الماكينة المناسبة والسعر الأفضل.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-white px-9 py-4 rounded-full font-semibold transition-all">
              واتساب: +201101017272
            </a>
            <Link to="/$countryCode/contact" params={{ countryCode: cc }} className="inline-flex items-center gap-2 border border-neutral-700 hover:border-neutral-500 text-white px-9 py-4 rounded-full font-semibold transition-colors">
              اتصل بنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
