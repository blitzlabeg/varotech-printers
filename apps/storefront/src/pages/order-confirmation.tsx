import { OrderDetails } from "@/components/order"
import { useLoaderData } from "@tanstack/react-router"

/**
 * Order Confirmation Page Pattern
 *
 * Demonstrates:
 * - useLoaderData for SSR-loaded order
 * - Displaying order after successful checkout
 * - OrderDetails component for order information
 */
const OrderConfirmation = () => {
  const { order } = useLoaderData({
    from: "/$countryCode/order/$orderId/confirmed",
  })

  return (
    <div className="min-h-screen pt-[104px] bg-surface-0">
      {/* Header */}
      <section className="bg-ink-0 text-white py-14">
        <div className="content-container">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-400 mb-3 block">Order Confirmed</span>
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">Thank you for your order</h1>
          <p className="text-neutral-400 mt-2">Order #{order.display_id}</p>
        </div>
      </section>

      <div className="content-container py-10">
        <OrderDetails order={order} />
      </div>
    </div>
  )
}

export default OrderConfirmation
