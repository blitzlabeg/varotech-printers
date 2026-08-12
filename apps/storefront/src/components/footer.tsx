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
    <footer className="bg-brand-900 text-white w-full">
      <div className="content-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to={baseHref || "/"} className="text-2xl font-display font-extrabold">
              GEMY<span className="text-accent-400">TECH</span>
            </Link>
            <p className="text-brand-200 text-sm leading-relaxed">{t.footer.description}</p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2 text-brand-100">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +201101017272
              </p>
              <p className="flex items-center gap-2 text-brand-100">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@gemytech.com
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t.footer.quickLinks}</h3>
            <ul className="space-y-2.5 text-sm text-brand-200">
              <li><Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><a href={`${baseHref}/about`} className="hover:text-white transition-colors">{t.nav.about}</a></li>
              <li><a href={`${baseHref}/gallery`} className="hover:text-white transition-colors">{t.nav.gallery}</a></li>
              <li><a href={`${baseHref}/services`} className="hover:text-white transition-colors">{t.nav.services}</a></li>
              <li><a href={`${baseHref}/contact`} className="hover:text-white transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t.footer.products}</h3>
            <ul className="space-y-2.5 text-sm text-brand-200">
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="hover:text-white transition-colors">{t.nav.products}</Link></li>
              <li><a href={`${baseHref}/store`} className="hover:text-white transition-colors">{t.nav.spareParts}</a></li>
              <li><a href={`${baseHref}/store`} className="hover:text-white transition-colors">{t.nav.inks}</a></li>
              <li><a href={`${baseHref}/store`} className="hover:text-white transition-colors">{t.nav.salesSystems}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t.footer.contact}</h3>
            <div className="space-y-2 text-sm">
              <p className="text-brand-200">{t.footer.callUs}: +201101017272</p>
              <div className="flex items-center gap-2">
                <p className="text-xs text-brand-300">{t.footer.rights}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-brand-300 mb-2">Region</p>
              <CountrySelect regions={regions ?? []} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="content-container py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-brand-300">
          <span>© {new Date().getFullYear()} GEMY TECH. {t.footer.rights}</span>
          <div className="flex gap-4">
            <a href={`${baseHref}/privacy`} className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href={`${baseHref}/terms`} className="hover:text-white transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
