import ErrorBoundary from "@/components/error-boundary"
import Footer from "@/components/footer"
import { Navbar } from "@/components/navbar"
import WhatsAppButton from "@/components/whatsapp-button"
import { CartProvider } from "@/lib/context/cart"
import { ToastProvider } from "@/lib/context/toast-context"
import { LanguageProvider } from "@/lib/i18n/context"
import { Outlet } from "@tanstack/react-router"

const Layout = () => {
  return (
    <LanguageProvider>
      <ToastProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="relative flex-1 z-0">
              <ErrorBoundary>
                <Outlet />
              </ErrorBoundary>
            </main>

            <Footer />
            <WhatsAppButton />
          </div>
        </CartProvider>
      </ToastProvider>
    </LanguageProvider>
  )
}

export default Layout
