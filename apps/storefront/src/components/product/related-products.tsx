import { Link } from "@tanstack/react-router"
import { HttpTypes } from "@medusajs/types"

interface RelatedProductsProps {
  products: HttpTypes.StoreProduct[]
  countryCode: string
  title?: string
}

export const RelatedProducts = ({
  products,
  countryCode,
  title = "You May Also Like",
}: RelatedProductsProps) => {
  if (!products || products.length === 0) {
    return null
  }

  const formatPrice = (amount?: number | null, currencyCode?: string | null) => {
    if (!amount || !currencyCode) return ""
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode.toUpperCase(),
    }).format(amount)
  }

  return (
    <section className="py-24 bg-surface-1 border-y border-border-1">
      <div className="content-container">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-text-100 mb-12 tracking-tight">
          {title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {products.slice(0, 4).map((product) => {
            const variant = product.variants?.[0]
            const calculatedPrice = variant?.calculated_price
            return (
              <Link
                key={product.id}
                to="/$countryCode/products/$handle"
                params={{ countryCode: countryCode || "us", handle: product.handle || "" }}
                className="group block bg-surface-0 rounded-2xl overflow-hidden border border-border-1 hover:border-ink-0 hover:shadow-xl hover:shadow-ink-0/5 transition-all duration-300"
              >
                <div className="aspect-[3/4] bg-surface-2 overflow-hidden relative">
                  {product.thumbnail ? (
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-text-500 text-xs">No Image</span>
                    </div>
                  )}
                  {calculatedPrice && (
                    <span className="absolute bottom-3 right-3 bg-ink-0 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      {formatPrice(
                        calculatedPrice.calculated_amount,
                        calculatedPrice.currency_code
                      )}
                    </span>
                  )}
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-sm font-medium text-text-100 mb-2 group-hover:text-brand-600 transition-colors">
                    {product.title}
                  </h3>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
