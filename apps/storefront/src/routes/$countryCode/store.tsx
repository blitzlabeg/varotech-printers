import { createFileRoute } from "@tanstack/react-router"
import Store from "@/pages/store"

export const Route = createFileRoute("/$countryCode/store")({
  head: () => ({
    meta: [
      { title: "المنتجات | GEMY TECH - ماكينات تصوير وطباعة" },
      { name: "description", content: "تصفح جميع ماكينات تصوير المستندات والطابعات الديجيتال وقطع الغيار والأحبار" },
    ],
  }),
  component: Store,
})
