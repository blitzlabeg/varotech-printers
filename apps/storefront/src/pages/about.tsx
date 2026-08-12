import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"

const About = () => {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen pt-32">
      {/* Hero */}
      <section className="bg-ink-0 text-white py-20">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold">{t.about.title}</h1>
          <p className="mt-4 text-lg text-neutral-400 max-w-2xl">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-surface-0">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-text-900 mb-6">{t.about.storyTitle}</h2>
            <p className="text-text-600 leading-relaxed mb-4">
              {t.about.story1}
            </p>
            <p className="text-text-600 leading-relaxed mb-4">
              {t.about.story2}
            </p>
            <p className="text-text-600 leading-relaxed">
              {t.about.story3}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["+15", t.about.exp],
              ["+1000", t.about.clients],
              ["+500", t.about.machines],
              ["24/7", t.about.support],
            ].map(([v, l]) => (
              <div key={l} className="bg-surface-1 rounded-2xl p-8 text-center">
                <div className="text-3xl font-bold text-text-100">{v}</div>
                <div className="text-sm text-text-500 mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-surface-1">
        <div className="content-container">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-text-900 mb-8 text-center">{t.about.valuesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "🎯", title: t.about.v1.title, desc: t.about.v1.desc },
              { icon: "⚡", title: t.about.v2.title, desc: t.about.v2.desc },
              { icon: "🤝", title: t.about.v3.title, desc: t.about.v3.desc },
            ].map((v) => (
              <div key={v.title} className="bg-surface-0 rounded-2xl p-8 text-center border border-neutral-100 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-semibold text-text-900 text-lg mb-2">{v.title}</h3>
                <p className="text-text-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
