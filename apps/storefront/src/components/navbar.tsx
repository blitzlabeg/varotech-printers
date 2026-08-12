import { AccountDropdown } from "@/components/account-dropdown"
import { CartDropdown } from "@/components/cart"
import { PredictiveSearch } from "@/components/search/predictive-search"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import * as NavigationMenu from "@radix-ui/react-navigation-menu"
import { Link, useLocation } from "@tanstack/react-router"
import { EllipsisHorizontal, ChevronDown } from "@medusajs/icons"
import { useTranslation } from "@/lib/i18n/context"
import { productCategories, sparePartsCategories, inkCategories } from "@/lib/data/catalog"
import { useState, useEffect } from "react"

export const Navbar = () => {
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)
  const baseHref = countryCode ? `/${countryCode}` : ""
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const { t, lang, toggleLanguage } = useTranslation()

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
            <a href="tel:+201101017272" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              +201101017272
            </a>
            <span className="hidden sm:block text-neutral-500">بيع وصيانة ماكينات التصوير والطباعة</span>
          </div>
          <button onClick={toggleLanguage} className="font-medium hover:text-white transition-colors">
            {lang === "ar" ? "English" : "العربية"}
          </button>
        </div>
      </div>

      {/* Main nav */}
      <header className={`border-b transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg border-border-1 shadow-sm' : 'bg-white border-transparent'}`}>
        <nav className="content-container flex items-center justify-between h-[68px] gap-4">
          {/* Logo */}
          <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-ink-0 flex items-center justify-center">
              <span className="text-brand-400 font-black text-sm leading-none">G</span>
            </span>
            <span className="text-xl font-display font-black tracking-tight text-ink-0">
              GEMY<span className="text-brand-600">TECH</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <NavigationMenu.Root className="hidden lg:flex flex-1 justify-center">
            <NavigationMenu.List className="flex items-center gap-1">
              <NavigationMenu.Item>
                <NavigationMenu.Link asChild>
                  <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-3.5 py-2 text-sm font-medium text-neutral-600 hover:text-ink-0 transition-colors">
                    الرئيسية
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>

              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-neutral-600 hover:text-ink-0 transition-colors flex items-center gap-1">
                  المنتجات <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-white border border-border-1 shadow-xl rounded-2xl min-w-[280px] z-50 p-2">
                  <NavigationMenu.Link asChild>
                    <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="block px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-surface-1 rounded-xl">
                      كل المنتجات
                    </Link>
                  </NavigationMenu.Link>
                  <div className="max-h-[380px] overflow-y-auto mt-1">
                    {productCategories.map((cat) => (
                      <NavigationMenu.Link key={cat} asChild>
                        <a href={`${baseHref}/store`} className="block px-4 py-2.5 text-sm text-neutral-600 hover:bg-surface-1 hover:text-ink-0 rounded-xl transition-colors">
                          {cat}
                        </a>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {/* Spare parts dropdown */}
              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-neutral-600 hover:text-ink-0 transition-colors flex items-center gap-1">
                  قطع غيار <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-white border border-border-1 shadow-xl rounded-2xl min-w-[280px] z-50 p-2">
                  <div className="max-h-[380px] overflow-y-auto">
                    {sparePartsCategories.map((cat) => (
                      <NavigationMenu.Link key={cat} asChild>
                        <a href={`${baseHref}/store`} className="block px-4 py-2.5 text-sm text-neutral-600 hover:bg-surface-1 hover:text-ink-0 rounded-xl transition-colors">
                          {cat}
                        </a>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {/* Inks/Toner dropdown */}
              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-neutral-600 hover:text-ink-0 transition-colors flex items-center gap-1">
                  أحبار <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-white border border-border-1 shadow-xl rounded-2xl min-w-[280px] z-50 p-2">
                  <div className="max-h-[380px] overflow-y-auto">
                    {inkCategories.map((cat) => (
                      <NavigationMenu.Link key={cat} asChild>
                        <a href={`${baseHref}/store`} className="block px-4 py-2.5 text-sm text-neutral-600 hover:bg-surface-1 hover:text-ink-0 rounded-xl transition-colors">
                          {cat}
                        </a>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {[
                { label: "خدمات ما بعد البيع", href: "/services" },
                { label: "المعرض", href: "/gallery" },
                { label: "من نحن", href: "/about" },
                { label: "اتصل بنا", href: "/contact" },
              ].map((item) => (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}${item.href}`} className="px-3.5 py-2 text-sm font-medium text-neutral-600 hover:text-ink-0 transition-colors">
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
              <DrawerTrigger className="lg:hidden text-neutral-600 hover:text-ink-0 p-2">
                <EllipsisHorizontal className="w-6 h-6" />
              </DrawerTrigger>
              <DrawerContent side="right">
                <DrawerHeader>
                  <DrawerTitle className="font-display font-black text-lg text-ink-0">
                    GEMY<span className="text-brand-600">TECH</span>
                  </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col py-2">
                  <DrawerClose asChild>
                    <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-surface-1">الرئيسية</Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-surface-1">المنتجات</Link>
                  </DrawerClose>
                  {productCategories.map((cat) => (
                    <DrawerClose key={cat} asChild>
                      <a href={`${baseHref}/store`} className="px-10 py-2.5 text-sm text-neutral-500 hover:bg-surface-1">{cat}</a>
                    </DrawerClose>
                  ))}
                  <DrawerClose asChild><a href={`${baseHref}/services`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-surface-1">خدمات ما بعد البيع</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/gallery`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-surface-1">المعرض</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/about`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-surface-1">من نحن</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/contact`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-surface-1">اتصل بنا</a></DrawerClose>
                  <div className="px-6 py-3 border-t border-border-1 mt-2">
                    <button onClick={toggleLanguage} className="text-sm text-brand-600 font-medium">{lang === "ar" ? "English" : "العربية"}</button>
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
