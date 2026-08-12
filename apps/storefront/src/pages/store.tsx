import { useLoaderData, Link } from "@tanstack/react-router"
import { useCategories } from "@/lib/hooks/use-categories"
import { useProducts } from "@/lib/hooks/use-products"
import { useState, useMemo } from "react"
import { HttpTypes } from "@medusajs/types"

const Store = () => {
  const { region } = useLoaderData({ from: "/$countryCode/store" })
  const countryCode = region?.countries?.[0]?.iso_2 || "eg"

  const [sortBy, setSortBy] = useState("featured")
  const [search, setSearch] = useState("")

  const { data: categories } = useCategories({
    fields: "id,name,handle",
    queryParams: { parent_category_id: "null", limit: 50 },
  })

  const { data: productsData } = useProducts({
    region_id: region?.id,
    query_params: { limit: 100, fields: "id,title,handle,thumbnail,description,*variants,*variants.calculated_price,*categories" },
  })

  const products = productsData?.pages?.[0]?.products || []

  const filtered = useMemo(() => {
    let result = [...products]
    if (search) {
      result = result.filter((p: any) => p.title.toLowerCase().includes(search.toLowerCase()))
    }
    if (sortBy === "price-asc") {
      result.sort((a: any, b: any) => (a.variants?.[0]?.calculated_price?.calculated_amount || 0) - (b.variants?.[0]?.calculated_price?.calculated_amount || 0))
    } else if (sortBy === "price-desc") {
      result.sort((a: any, b: any) => (b.variants?.[0]?.calculated_price?.calculated_amount || 0) - (a.variants?.[0]?.calculated_price?.calculated_amount || 0))
    } else if (sortBy === "newest") {
      result.sort((a: any, b: any) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
    }
    return result
  }, [products, search, sortBy])

  return (
    <div className="min-h-screen pt-32 bg-white">
      <div className="content-container pb-20">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-neutral-900 tracking-tight">المنتجات</h1>
          <p className="text-neutral-500 mt-2">تصفح جميع ماكينات التصوير والطباعة لدينا ({filtered.length} منتج)</p>
        </div>

        {/* Search + sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 bg-white"
          >
            <option value="featured">ترتيب افتراضي</option>
            <option value="newest">الأحدث</option>
            <option value="price-asc">السعر: من الأقل للأعلى</option>
            <option value="price-desc">السعر: من الأعلى للأقل</option>
          </select>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              to="/$countryCode/categories/$handle"
              params={{ countryCode, handle: cat.handle }}
              className="px-4 py-2 rounded-full text-sm font-medium text-neutral-600 bg-neutral-50 hover:bg-neutral-100 transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Products grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-neutral-500">لا توجد منتجات مطابقة</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((product: any) => (
              <Link
                key={product.id}
                to="/$countryCode/products/$handle"
                params={{ countryCode, handle: product.handle }}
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
        )}
      </div>
    </div>
  )
}

export default Store
