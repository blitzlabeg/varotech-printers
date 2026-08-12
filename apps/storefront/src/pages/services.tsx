import { useTranslation } from "@/lib/i18n/context"

const Services = () => {
  const { t } = useTranslation()
  const services = [
    { icon: "🔧", title: t.services.s1.title, desc: t.services.s1.desc },
    { icon: "🛠️", title: t.services.s2.title, desc: t.services.s2.desc },
    { icon: "⚠️", title: t.services.s3.title, desc: t.services.s3.desc },
    { icon: "📖", title: t.services.s4.title, desc: t.services.s4.desc },
    { icon: "💬", title: t.services.s5.title, desc: t.services.s5.desc },
    { icon: "🎓", title: t.services.s6.title, desc: t.services.s6.desc },
  ]

  return (
    <div className="min-h-screen pt-32">
      <section className="bg-ink-0 text-white py-20">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold">{t.services.title}</h1>
          <p className="mt-4 text-lg text-brand-100 max-w-2xl">{t.services.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-surface-0">
        <div className="content-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-surface-1 rounded-2xl p-8 border border-border-100 hover:border-brand-200 hover:shadow-lg transition-all">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-semibold text-text-900 text-lg mb-2">{s.title}</h3>
              <p className="text-text-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Services
