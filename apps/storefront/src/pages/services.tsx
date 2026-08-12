const Services = () => {
  const services = [
    { icon: "🔧", title: "الدعم الفني", desc: "دعم فني متخصص لحل جميع المشاكل التقنية" },
    { icon: "🛠️", title: "الصيانة الدورية", desc: "صيانة وقائية دورية للحفاظ على كفاءة الماكينات" },
    { icon: "⚠️", title: "بلاغات الأعطال", desc: "استقبال بلاغات الأعطال وسرعة الاستجابة" },
    { icon: "📖", title: "سيرفيس مانوال", desc: "أدلة الخدمة والصيانة لجميع الماكينات" },
    { icon: "💬", title: "الشكاوى والمقترحات", desc: "قنوات مخصصة لاستقبال الشكاوى والمقترحات" },
    { icon: "🎓", title: "تدريب", desc: "تدريب فريق العمل على استخدام الماكينات بكفاءة" },
  ]

  return (
    <div className="min-h-screen pt-32">
      <section className="bg-gradient-to-l from-brand-800 to-brand-900 text-white py-20">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-bold">خدمات ما بعد البيع</h1>
          <p className="mt-4 text-lg text-brand-100 max-w-2xl">نلتزم بتقديم خدمة ممتازة لعملائنا بعد إتمام عملية الشراء</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="content-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-neutral-50 rounded-2xl p-8 border border-neutral-100 hover:border-brand-200 hover:shadow-lg transition-all">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-semibold text-neutral-900 text-lg mb-2">{s.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Services
