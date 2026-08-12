import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"

const About = () => {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen pt-32">
      {/* Hero */}
      <section className="bg-gradient-to-l from-brand-800 to-brand-900 text-white py-20">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold">من نحن</h1>
          <p className="mt-4 text-lg text-brand-100 max-w-2xl">
            جيمي تك - شريكك الموثوق في ماكينات التصوير والطباعة
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-6">قصتنا</h2>
            <p className="text-neutral-600 leading-relaxed mb-4">
              مؤسسة جيمي تك متخصصة في بيع وصيانة ماكينات تصوير المستندات والطابعات الديجيتال وماكينات اللوحات الهندسية بأحدث التقنيات العالمية.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-4">
              نقدم خدماتنا للشركات والمؤسسات والأفراد بجميع أنحاء جمهورية مصر العربية، مع توفير قطع الغيار الأصلية والأحبار عالية الجودة.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              فريقنا من المهندسين والفنيين المتخصصين على أتم الاستعداد لتقديم الدعم الفني وخدمات الصيانة على مدار الساعة.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["+15", "سنة خبرة"],
              ["+1000", "عميل راضٍ"],
              ["+500", "ماكينة مباعة"],
              ["24/7", "دعم فني"],
            ].map(([v, l]) => (
              <div key={l} className="bg-brand-50 rounded-2xl p-8 text-center">
                <div className="text-3xl font-bold text-brand-700">{v}</div>
                <div className="text-sm text-neutral-500 mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-neutral-50">
        <div className="content-container">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-8 text-center">قيمنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "🎯", title: "الجودة", desc: "نقدم فقط المنتجات الأصلية المعتمدة مع ضمان حقيقي" },
              { icon: "⚡", title: "السرعة", desc: "استجابة سريعة وتنفيذ فوري لطلبات العملاء" },
              { icon: "🤝", title: "الأمانة", desc: "شفافية كاملة في الأسعار والمواصفات وخدمات ما بعد البيع" },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 text-center border border-neutral-100 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-semibold text-neutral-900 text-lg mb-2">{v.title}</h3>
                <p className="text-neutral-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
