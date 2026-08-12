import Home from "@/pages/home"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/$countryCode/")({
  head: () => ({
    meta: [
      { title: "GEMY TECH - ماكينات تصوير وطباعة | بيع وصيانة" },
      { name: "description", content: "متخصصون في بيع وصيانة ماكينات تصوير المستندات والطابعات الديجيتال وماكينات اللوحات الهندسية" },
    ],
  }),
  component: Home,
})
