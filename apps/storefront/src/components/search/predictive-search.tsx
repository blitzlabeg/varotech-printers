import { useState, useEffect, useRef } from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { MagnifyingGlass, XMark } from "@medusajs/icons"
import { useProducts } from "@/lib/hooks/use-products"
import { useRegion } from "@/lib/hooks/use-regions"
import { getCountryCodeFromPath } from "@/lib/utils/region"

export const PredictiveSearch = () => {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)

  const { data: region } = useRegion({ country_code: countryCode || "" })

  const { data: searchResults } = useProducts({
    query_params: {
      q: query,
      limit: 6,
      fields: "id,title,handle,thumbnail,calculated_price",
    },
    region_id: region?.id,
  })

  const products = searchResults?.pages.flatMap((page) => page.products) || []

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    setQuery("")
  }

  const formatPrice = (amount?: number | null) => {
    if (!amount) return ""
    return amount.toLocaleString("ar-EG") + " ج.م"
  }

  return (
    <div className="relative" ref={searchRef}>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center text-neutral-600 hover:text-ink-0 transition-colors p-2"
          aria-label="Search"
        >
          <MagnifyingGlass className="w-5 h-5" />
        </button>
      )}

      {isOpen && (
        <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[480px] bg-surface-0 border border-border-2 shadow-2xl shadow-ink-0/10 rounded-2xl overflow-hidden z-50">
          <div className="p-4">
            <div className="relative">
              <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن منتج أو موديل..."
                className="w-full pl-12 pr-12 py-3.5 rounded-full border border-border-2 bg-surface-1 focus:outline-none focus:border-ink-0 focus:ring-1 focus:ring-ink-0/10 transition-all text-text-100 placeholder:text-text-400"
                autoFocus
              />
              <button onClick={handleClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-400 hover:text-ink-0 transition-colors">
                <XMark className="w-5 h-5" />
              </button>
            </div>
          </div>

          {query.length > 2 && (
            <div className="border-t border-border-1 max-h-96 overflow-y-auto">
              {products.length > 0 ? (
                <div className="p-3">
                  <p className="text-xs text-text-400 px-3 mb-2">{products.length} نتيجة</p>
                  <div className="space-y-1">
                    {products.map((product) => {
                      const variant = product.variants?.[0]
                      const calculatedPrice = variant?.calculated_price
                      return (
                        <Link
                          key={product.id}
                          to="/$countryCode/products/$handle"
                          params={{ countryCode: countryCode || "us", handle: product.handle || "" }}
                          onClick={handleClose}
                          className="flex items-center gap-3 hover:bg-surface-1 p-3 rounded-xl transition-colors"
                        >
                          <div className="w-14 h-14 bg-surface-2 flex-shrink-0 overflow-hidden rounded-lg">
                            {product.thumbnail ? (
                              <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-2xl">🖨️</div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-text-100 truncate">{product.title}</h4>
                            {calculatedPrice && (
                              <p className="text-sm text-brand-600 font-medium mt-0.5">{formatPrice(calculatedPrice.calculated_amount)}</p>
                            )}
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p className="text-text-300">لا توجد نتائج مطابقة</p>
                  <p className="text-sm text-text-400 mt-1">جرّب كلمة بحث أخرى</p>
                </div>
              )}
            </div>
          )}

          {query.length > 0 && query.length <= 2 && (
            <div className="p-4 border-t border-border-1 text-center text-sm text-text-400">
              اكتب 3 أحرف على الأقل للبحث
            </div>
          )}
        </div>
      )}
    </div>
  )
}
