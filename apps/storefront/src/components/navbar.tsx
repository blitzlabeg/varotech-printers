import { AccountDropdown } from "@/components/account-dropdown"
import { CartDropdown } from "@/components/cart"
import { PredictiveSearch } from "@/components/search/predictive-search"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import * as NavigationMenu from "@radix-ui/react-navigation-menu"
import { Link, useLocation } from "@tanstack/react-router"
import { EllipsisHorizontal, ChevronDown } from "@medusajs/icons"
import { useTranslation } from "@/lib/i18n/context"
import { useTheme } from "@/lib/theme/context"
import { productCategories, sparePartsCategories, inkCategories, localizeCategory } from "@/lib/data/catalog"
import { useState, useEffect } from "react"

export const Navbar = () => {
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)
  const baseHref = countryCode ? `/${countryCode}` : ""
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const { t, lang, toggleLanguage } = useTranslation()
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsVisible(currentScrollY <= lastScrollY || currentScrollY < 50)
      setScrolled(currentScrollY > 20)
      setLastScrollY(currentScrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <div className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
      {/* Top bar */}
      <div className="bg-ink-0 text-neutral-300 text-xs">
        <div className="content-container flex items-center justify-between py-2">
          <div className="flex items-center gap-5">
            <a href="tel:+201158729085" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              +201158729085
            </a>
            <span className="hidden sm:block text-neutral-500">{t.topbar.slogan}</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="font-medium hover:text-white transition-colors flex items-center gap-1">
              {theme === "dark" ? (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
              {theme === "dark" ? "فاتح" : "داكن"}
            </button>
            <button onClick={toggleLanguage} className="font-medium hover:text-white transition-colors">
              {lang === "ar" ? "English" : "العربية"}
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className={`border-b transition-all duration-300 ${scrolled ? 'bg-surface-0/95 backdrop-blur-lg border-border-1 shadow-sm' : 'bg-surface-0 border-transparent'}`}>
        <nav className="content-container flex items-center justify-between h-[68px] gap-4">
          {/* Logo */}
          <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-ink-0 flex items-center justify-center">
              <span className="text-brand-400 font-black text-sm leading-none">G</span>
            </span>
            <span className="text-xl font-display font-black tracking-tight text-text-100">
              VARO<span className="text-brand-600">TECH</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <NavigationMenu.Root className="hidden lg:flex flex-1 justify-center">
            <NavigationMenu.List className="flex items-center gap-1">
              <NavigationMenu.Item>
                <NavigationMenu.Link asChild>
                  <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors">
                    {t.nav.home}
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>

              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors flex items-center gap-1">
                  {t.nav.products} <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-surface-0 border border-border-1 shadow-xl rounded-2xl min-w-[280px] z-50 p-2">
                  <NavigationMenu.Link asChild>
                    <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="block px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-surface-1 rounded-xl">
                      {t.nav.allProducts}
                    </Link>
                  </NavigationMenu.Link>
                  <div className="max-h-[380px] overflow-y-auto mt-1">
                    {productCategories.map((cat) => (
                      <NavigationMenu.Link key={cat.en} asChild>
                        <a href={`${baseHref}/store`} className="block px-4 py-2.5 text-sm text-text-300 hover:bg-surface-1 hover:text-text-100 rounded-xl transition-colors">
                          {localizeCategory(cat, lang)}
                        </a>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors flex items-center gap-1">
                  {t.nav.spareParts} <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-surface-0 border border-border-1 shadow-xl rounded-2xl min-w-[280px] z-50 p-2">
                  <div className="max-h-[380px] overflow-y-auto">
                    {sparePartsCategories.map((cat) => (
                      <NavigationMenu.Link key={cat.en} asChild>
                        <a href={`${baseHref}/store`} className="block px-4 py-2.5 text-sm text-text-300 hover:bg-surface-1 hover:text-text-100 rounded-xl transition-colors">
                          {localizeCategory(cat, lang)}
                        </a>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors flex items-center gap-1">
                  {t.nav.inks} <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-surface-0 border border-border-1 shadow-xl rounded-2xl min-w-[280px] z-50 p-2">
                  <div className="max-h-[380px] overflow-y-auto">
                    {inkCategories.map((cat) => (
                      <NavigationMenu.Link key={cat.en} asChild>
                        <a href={`${baseHref}/store`} className="block px-4 py-2.5 text-sm text-text-300 hover:bg-surface-1 hover:text-text-100 rounded-xl transition-colors">
                          {localizeCategory(cat, lang)}
                        </a>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {[
                { label: t.nav.services, href: "/services" },
                { label: t.nav.gallery, href: "/gallery" },
                { label: t.nav.about, href: "/about" },
                { label: t.nav.contact, href: "/contact" },
              ].map((item) => (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}${item.href}`} className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors">
                      {item.label}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ))}
            </NavigationMenu.List>
          </NavigationMenu.Root>

          {/* Right */}
          <div className="flex items-center gap-1 shrink-0">
            <PredictiveSearch />
            <AccountDropdown />
            <CartDropdown />
            <Drawer>
              <DrawerTrigger className="lg:hidden text-text-400 hover:text-text-100 p-2">
                <EllipsisHorizontal className="w-6 h-6" />
              </DrawerTrigger>
              <DrawerContent side="right">
                <DrawerHeader>
                  <DrawerTitle className="font-display font-black text-lg text-text-100">
                    VARO<span className="text-brand-600">TECH</span>
                  </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col py-2">
                  <DrawerClose asChild>
                    <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.home}</Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.products}</Link>
                  </DrawerClose>
                  {productCategories.map((cat) => (
                    <DrawerClose key={cat.en} asChild>
                      <a href={`${baseHref}/store`} className="px-10 py-2.5 text-sm text-text-400 hover:bg-surface-1">{localizeCategory(cat, lang)}</a>
                    </DrawerClose>
                  ))}
                  <DrawerClose asChild><a href={`${baseHref}/services`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.services}</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/gallery`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.gallery}</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/about`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.about}</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/contact`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.contact}</a></DrawerClose>
                  <div className="px-6 py-3 border-t border-border-1 mt-2 flex items-center gap-4">
                    <button onClick={toggleLanguage} className="text-sm text-brand-600 font-medium">{lang === "ar" ? "English" : "العربية"}</button>
                    <button onClick={toggleTheme} className="text-sm text-text-400 font-medium">{theme === "dark" ? "Light" : "Dark"}</button>
                  </div>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </nav>
      </header>
    </div>
  )
}
