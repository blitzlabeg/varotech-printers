import { useState } from "react"
import { useTranslation } from "@/lib/i18n/context"
import { branches } from "@/lib/data/catalog"

const Contact = () => {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 bg-neutral-50">
        <div className="content-container max-w-lg mx-auto text-center py-20">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-3">تم إرسال رسالتك بنجاح</h2>
          <p className="text-neutral-600 mb-6">سنتواصل معك في أقرب وقت ممكن</p>
          <button onClick={() => setSubmitted(false)} className="text-brand-600 font-medium hover:text-brand-700">إرسال رسالة أخرى</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 bg-neutral-50">
      <div className="content-container py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900">اتصل بنا</h1>
          <p className="text-neutral-600 mt-3">نحن هنا لخدمتك - تواصل معنا في أي وقت</p>
        </div>

        {/* Branches */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {branches.map((b) => (
            <div key={b.name} className="bg-white rounded-xl p-6 border border-neutral-100">
              <div className="text-xl mb-2">📍</div>
              <h3 className="font-bold text-neutral-900 mb-2">{b.name}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed mb-3">{b.address}</p>
              <div className="space-y-1 text-sm">
                <p className="text-neutral-700"><span className="text-neutral-400">المبيعات:</span> {b.phone}</p>
                <p className="text-neutral-700"><span className="text-neutral-400">الأرضى:</span> {b.landline}</p>
              </div>
              <div className="mt-3 flex gap-2">
                <a href={`tel:${b.phone.replace("+", "")}`} className="flex-1 text-center bg-brand-700 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors">اتصال</a>
                <a href={`https://wa.me/2${b.phone.replace("+", "")}`} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-[#25D366] text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-[#1ebe5b] transition-colors">واتساب</a>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { icon: "📞", title: "اتصل بنا", value: "+201101017272" },
              { icon: "📧", title: "البريد الإلكتروني", value: "info@gemytech.com" },
              { icon: "🕐", title: "ساعات العمل", value: "السبت - الخميس: 9 ص - 6 م" },
            ].map((c) => (
              <div key={c.title} className="bg-white rounded-xl p-6 border border-neutral-100 flex items-center gap-4">
                <div className="text-2xl">{c.icon}</div>
                <div>
                  <div className="text-sm text-neutral-500">{c.title}</div>
                  <div className="font-semibold text-neutral-900">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl p-8 border border-neutral-100">
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label={t.common.name} type="text" placeholder="اسمك الكامل" />
                <Field label={t.common.email} type="email" placeholder="you@example.com" />
                <Field label={t.common.phone} type="tel" placeholder="+20 1xx xxx xxxx" />
                <Field label={t.common.subject} type="text" placeholder="الموضوع" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-neutral-700">{t.common.message}</label>
                <textarea rows={5} placeholder="اكتب رسالتك هنا..." className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 resize-none" />
              </div>
              <button type="submit" className="w-full md:w-auto bg-brand-700 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-brand-600 transition-colors">
                {t.common.send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, type, placeholder }: { label: string; type: string; placeholder: string }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-neutral-700">{label}</label>
      <input type={type} placeholder={placeholder} className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20" />
    </div>
  )
}

export default Contact
