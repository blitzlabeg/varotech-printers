import Home from "@/pages/home"
import { createFileRoute } from "@tanstack/react-router"
import { getRegion } from "@/lib/data/regions"

export const Route = createFileRoute("/$countryCode/")({
  loader: async ({ params, context }) => {
    const { countryCode } = params
    const { queryClient } = context

    const region = await queryClient.ensureQueryData({
      queryKey: ["region", countryCode],
      queryFn: () => getRegion({ country_code: countryCode }),
    })

    return { countryCode, region: region || null }
  },
  head: () => ({
    meta: [
      { title: "GEMY TECH - ماكينات تصوير وطباعة | بيع وصيانة" },
      { name: "description", content: "متخصصون في بيع وصيانة ماكينات تصوير المستندات والطابعات الديجيتال وماكينات اللوحات الهندسية" },
    ],
  }),
  component: Home,
})
