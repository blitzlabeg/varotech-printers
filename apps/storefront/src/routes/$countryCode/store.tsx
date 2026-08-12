import { createFileRoute, notFound } from "@tanstack/react-router"
import { getRegion } from "@/lib/data/regions"
import Store from "@/pages/store"
import { listProducts } from "@/lib/data/products"
import { HttpTypes } from "@medusajs/types"

export const Route = createFileRoute("/$countryCode/store")({
  loader: async ({ params, context }) => {
    const { countryCode } = params
    const { queryClient } = context

    const region = await queryClient.ensureQueryData({
      queryKey: ["region", countryCode],
      queryFn: () => getRegion({ country_code: countryCode }),
    })

    if (!region) {
      throw notFound()
    }

    const { products } = await queryClient.ensureQueryData({
      queryKey: ["products", { region_id: region.id }],
      queryFn: () => listProducts({
        query_params: { limit: 100, order: "-created_at" },
        region_id: region.id,
      }),
    })

    return {
      countryCode,
      region,
      products: products as HttpTypes.StoreProduct[],
    }
  },
  head: () => ({
    meta: [
      { title: "المنتجات | GEMY TECH - ماكينات تصوير وطباعة" },
      { name: "description", content: "تصفح جميع ماكينات تصوير المستندات والطابعات الديجيتال وقطع الغيار والأحبار" },
    ],
  }),
  component: Store,
})
