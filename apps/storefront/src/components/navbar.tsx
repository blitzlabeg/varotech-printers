import { AccountDropdown } from "@/components/account-dropdown"
import { CartDropdown } from "@/components/cart"
import { PredictiveSearch } from "@/components/search/predictive-search"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { useCategories } from "@/lib/hooks/use-categories"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import * as NavigationMenu from "@radix-ui/react-navigation-menu"
import { Link, useLocation } from "@tanstack/react-router"
import { EllipsisHorizontal, ChevronDown } from "@medusajs/icons"
import { useTranslation } from "@/lib/i18n/context"
import { useState, useEffect } from "react"

export const Navbar = () => {
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)
  const baseHref = countryCode ? `/${countryCode}` : ""
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const { t, lang, toggleLanguage } = useTranslation()

  const { data: categories } = useCategories({
    fields: "id,name,handle,parent_category_id",
    queryParams: { parent_category_id: "null", limit: 20 },
  })

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsVisible(currentScrollY <= lastScrollY || currentScrollY < 50)
      setLastScrollY(currentScrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <>
      <div className={`fixed top-0 inset-x-0 z-50 bg-white shadow-sm transition-transform duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
        {/* Top bar */}
        <div className="bg-brand-800 text-white text-sm">
          <div className="content-container flex items-center justify-between py-2">
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +201101017272
              </span>
              <span className="hidden sm:flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@gemytech.com
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={toggleLanguage} className="text-xs font-medium hover:text-brand-200 transition-colors flex items-center gap-1">
                {lang === "ar" ? "English" : "العربية"}
              </button>
              <Link to="/$countryCode/account" params={{ countryCode: countryCode || "us" }} className="text-xs hover:text-brand-200 transition-colors">
                {t.nav.login}
              </Link>
            </div>
          </div>
        </div>

        {/* Main header */}
        <header className="border-b border-neutral-100">
          <nav className="content-container flex items-center justify-between h-[70px] gap-6">
            {/* Logo */}
            <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="text-2xl font-display font-extrabold text-brand-700 tracking-tight shrink-0">
              GEMY<span className="text-accent-500">TECH</span>
            </Link>

            {/* Desktop nav */}
            <NavigationMenu.Root className="hidden lg:flex flex-1 justify-center">
              <NavigationMenu.List className="flex items-center gap-1">
                <NavigationMenu.Item>
                  <NavigationMenu.Link asChild>
                    <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">
                      {t.nav.home}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>

                {/* Products dropdown */}
                <NavigationMenu.Item className="relative">
                  <NavigationMenu.Trigger className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors flex items-center gap-1">
                    {t.nav.products} <ChevronDown className="w-3.5 h-3.5" />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content className="absolute left-0 top-full mt-1 bg-white border border-neutral-200 shadow-xl rounded-xl min-w-[260px] z-50 p-2">
                    <NavigationMenu.Link asChild>
                      <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="block px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 rounded-lg">
                        {t.common.viewAll}
                      </Link>
                    </NavigationMenu.Link>
                    <div className="max-h-[400px] overflow-y-auto">
                      {categories?.map((cat) => (
                        <NavigationMenu.Link key={cat.id} asChild>
                          <Link to="/$countryCode/categories/$handle" params={{ countryCode: countryCode || "us", handle: cat.handle }} className="block px-4 py-2.5 text-sm text-neutral-700 hover:bg-brand-50 hover:text-brand-700 rounded-lg transition-colors">
                            {cat.name}
                          </Link>
                        </NavigationMenu.Link>
                      ))}
                    </div>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>

                <NavigationMenu.Item>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}/services`} className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">
                      {t.nav.services}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>

                <NavigationMenu.Item>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}/gallery`} className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">
                      {t.nav.gallery}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>

                <NavigationMenu.Item>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}/about`} className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">
                      {t.nav.about}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>

                <NavigationMenu.Item>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}/contact`} className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors">
                      {t.nav.contact}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              </NavigationMenu.List>
            </NavigationMenu.Root>

            {/* Right icons */}
            <div className="flex items-center gap-2">
              <PredictiveSearch />
              <AccountDropdown />
              <CartDropdown />
              <Drawer>
                <DrawerTrigger className="lg:hidden text-neutral-700 hover:text-brand-700 p-2">
                  <EllipsisHorizontal className="w-6 h-6" />
                </DrawerTrigger>
                <DrawerContent side="right">
                  <DrawerHeader>
                    <DrawerTitle className="font-display font-bold text-lg text-brand-700">GEMY TECH</DrawerTitle>
                  </DrawerHeader>
                  <div className="flex flex-col py-2">
                    <DrawerClose asChild>
                      <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-brand-50">{t.nav.home}</Link>
                    </DrawerClose>
                    <DrawerClose asChild>
                      <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-brand-50">{t.nav.products}</Link>
                    </DrawerClose>
                    {categories?.map((cat) => (
                      <DrawerClose key={cat.id} asChild>
                        <Link to="/$countryCode/categories/$handle" params={{ countryCode: countryCode || "us", handle: cat.handle }} className="px-10 py-2.5 text-sm text-neutral-600 hover:bg-brand-50">{cat.name}</Link>
                      </DrawerClose>
                    ))}
                    <DrawerClose asChild>
                      <a href={`${baseHref}/services`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-brand-50">{t.nav.services}</a>
                    </DrawerClose>
                    <DrawerClose asChild>
                      <a href={`${baseHref}/gallery`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-brand-50">{t.nav.gallery}</a>
                    </DrawerClose>
                    <DrawerClose asChild>
                      <a href={`${baseHref}/about`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-brand-50">{t.nav.about}</a>
                    </DrawerClose>
                    <DrawerClose asChild>
                      <a href={`${baseHref}/contact`} className="px-6 py-3.5 text-neutral-800 font-medium hover:bg-brand-50">{t.nav.contact}</a>
                    </DrawerClose>
                    <div className="px-6 py-3 border-t border-neutral-100 mt-2 flex items-center gap-4">
                      <button onClick={toggleLanguage} className="text-sm text-brand-600 font-medium">{lang === "ar" ? "English" : "العربية"}</button>
                    </div>
                  </div>
                </DrawerContent>
              </Drawer>
            </div>
          </nav>
        </header>
      </div>
    </>
  )
}
