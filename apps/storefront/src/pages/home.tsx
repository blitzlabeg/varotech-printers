import { useLoaderData, Link } from "@tanstack/react-router"
import { useProducts } from "@/lib/hooks/use-products"
import { useCategories } from "@/lib/hooks/use-categories"
import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"
import { WHATSAPP_NUMBER } from "@/lib/data/catalog"

const Home = () => {
  const { region } = useLoaderData({ from: "/$countryCode/" })
  const { t } = useTranslation()

  const { data: categories } = useCategories({
    fields: "id,name,handle",
    queryParams: { parent_category_id: "null", limit: 13 },
  })

  const { data: productsData } = useProducts({
    region_id: region?.id,
    query_params: { limit: 12, fields: "id,title,handle,thumbnail,*variants,*variants.calculated_price" },
  })

  const products = productsData?.pages?.[0]?.products || []

  return (
    <div className="flex flex-col bg-white">
      {/* ===== HERO ===== */}
      <section className="relative bg-neutral-50 border-b border-neutral-100 overflow-hidden">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 md:py-28">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full mb-8">
              بيع وصيانة ماكينات التصوير والطباعة
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-neutral-900 leading-[1.05] tracking-tight">
              ماكينات تصوير
              <br />
              <span className="text-emerald-600">وطباعة</span> بأفضل الأسعار
            </h1>
            <p className="mt-6 text-lg text-neutral-500 max-w-xl leading-relaxed">
              متخصصون في بيع وصيانة ماكينات تصوير المستندات والطابعات الديجيتال ولوحات الهندسية بأحدث التقنيات العالمية.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/$countryCode/store"
                params={{ countryCode: region?.countries?.[0]?.iso_2 || "eg" }}
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white px-8 py-4 rounded-xl font-medium hover:bg-neutral-800 transition-colors"
              >
                تصفح المنتجات <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-neutral-200 text-neutral-700 px-8 py-4 rounded-xl font-medium hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
              >
                طلب سعر عبر واتساب
              </a>
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="relative w-[420px] h-[420px] rounded-full bg-gradient-to-br from-neutral-100 to-neutral-50 flex items-center justify-center">
              <div className="absolute inset-8 rounded-full border border-neutral-200" />
              <div className="absolute inset-16 rounded-full border border-neutral-200" />
              <span className="text-9xl">🖨️</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      {categories && categories.length > 0 && (
        <section className="py-20 bg-white">
          <div className="content-container">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold text-neutral-900 tracking-tight">الأقسام</h2>
              <Link to="/$countryCode/store" params={{ countryCode: region?.countries?.[0]?.iso_2 || "eg" }} className="text-sm font-medium text-neutral-500 hover:text-neutral-900 flex items-center gap-1 transition-colors">
                عرض الكل <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to="/$countryCode/categories/$handle"
                  params={{ countryCode: region?.countries?.[0]?.iso_2 || "eg", handle: cat.handle }}
                  className="group p-6 rounded-2xl border border-neutral-100 hover:border-neutral-300 hover:shadow-sm transition-all duration-300 text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-neutral-50 flex items-center justify-center text-2xl mb-4 group-hover:bg-emerald-50 transition-colors">
                    🖨️
                  </div>
                  <span className="text-sm font-medium text-neutral-800 group-hover:text-emerald-700 transition-colors leading-snug">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== PRODUCTS ===== */}
      {products.length > 0 && (
        <section className="py-20 bg-neutral-50 border-t border-neutral-100">
          <div className="content-container">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold text-neutral-900 tracking-tight">أحدث المنتجات</h2>
              <Link to="/$countryCode/store" params={{ countryCode: region?.countries?.[0]?.iso_2 || "eg" }} className="text-sm font-medium text-neutral-500 hover:text-neutral-900 flex items-center gap-1 transition-colors">
                عرض الكل <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product: any) => (
                <Link
                  key={product.id}
                  to="/$countryCode/products/$handle"
                  params={{ countryCode: region?.countries?.[0]?.iso_2 || "eg", handle: product.handle }}
                  className="group bg-white rounded-2xl border border-neutral-100 overflow-hidden hover:shadow-lg hover:shadow-neutral-200/50 hover:border-neutral-200 transition-all duration-300"
                >
                  <div className="aspect-square bg-neutral-100 overflow-hidden flex items-center justify-center">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    ) : (
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-500">🖨️</span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-neutral-900 text-sm leading-snug group-hover:text-emerald-700 transition-colors">{product.title}</h3>
                    {product.variants?.[0]?.calculated_price && (
                      <p className="mt-2 text-neutral-900 font-bold">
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
      <section className="py-20 bg-white">
        <div className="content-container">
          <h2 className="text-3xl font-bold text-neutral-900 tracking-tight mb-10 text-center">لماذا تختارنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: "🏆", title: "خبرة واسعة", desc: "سنوات من الخبرة في مجال ماكينات التصوير والطباعة" },
              { icon: "💰", title: "أسعار منافسة", desc: "أفضل الأسعار في السوق المصري" },
              { icon: "🔧", title: "دعم فني متكامل", desc: "خدمة ما بعد البيع وصيانة دورية" },
              { icon: "✅", title: "ضمان حقيقي", desc: "ضمان على جميع الماكينات" },
            ].map((f) => (
              <div key={f.title} className="text-center p-8 rounded-2xl border border-neutral-100 hover:border-neutral-200 hover:shadow-sm transition-all">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-neutral-900 mb-2">{f.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-neutral-900">
        <div className="content-container flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">اتصل بنا الآن</h2>
            <p className="text-neutral-400 mt-2">+201101017272</p>
          </div>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-neutral-900 px-8 py-4 rounded-xl font-medium hover:bg-neutral-100 transition-colors">
            تواصل عبر واتساب
          </a>
        </div>
      </section>
    </div>
  )
}

export default Home
