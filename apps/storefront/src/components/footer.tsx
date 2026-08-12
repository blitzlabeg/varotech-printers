import CountrySelect from "@/components/country-select"
import { useRegions } from "@/lib/hooks/use-regions"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import { useTranslation } from "@/lib/i18n/context"
import { Link, useLocation } from "@tanstack/react-router"

const Footer = () => {
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)
  const baseHref = countryCode ? `/${countryCode}` : ""
  const { t } = useTranslation()
  const { data: regions } = useRegions({ fields: "id, currency_code, *countries" })

  return (
    <footer className="bg-ink-0 text-neutral-300">
      <div className="content-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link to={baseHref || "/"} className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                <span className="text-brand-400 font-black text-sm leading-none">G</span>
              </span>
              <span className="text-xl font-display font-black text-white">
                GEMY<span className="text-brand-400">TECH</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed">
              موردون معتمدون لماكينات تصوير المستندات والطابعات الديجيتال ولوحات الهندسية — جديدة واستيراد.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+201101017272" className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +201101017272
              </a>
              <p className="flex items-center gap-2 text-neutral-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@gemytech.com
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">روابط سريعة</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">الرئيسية</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">المنتجات</Link></li>
              <li><a href={`${baseHref}/services`} className="text-neutral-400 hover:text-white transition-colors">خدمات ما بعد البيع</a></li>
              <li><a href={`${baseHref}/gallery`} className="text-neutral-400 hover:text-white transition-colors">المعرض</a></li>
              <li><a href={`${baseHref}/about`} className="text-neutral-400 hover:text-white transition-colors">من نحن</a></li>
              <li><a href={`${baseHref}/contact`} className="text-neutral-400 hover:text-white transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">الأقسام</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">ماكينات تصوير مستندات</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">ماكينات طباعة ديجيتال</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">ماكينات لوحات هندسية</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">قطع غيار وأحبار</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">التواصل</h3>
            <div className="space-y-3 text-sm">
              <p className="text-neutral-400">السبت - الخميس: 9 صباحاً - 6 مساءً</p>
              <div>
                <p className="text-neutral-500 text-xs mb-1.5">المنطقة</p>
                <CountrySelect regions={regions ?? []} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="content-container py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <span>© {new Date().getFullYear()} GEMY TECH. {t.footer.rights}</span>
          <div className="flex gap-5">
            <a href={`${baseHref}/privacy`} className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href={`${baseHref}/terms`} className="hover:text-white transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
