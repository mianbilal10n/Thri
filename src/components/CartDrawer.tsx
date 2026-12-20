import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_INFO } from '../config/storeConfig';
import { useCart, type SavedOrder } from '../context/CartContext';
import { buildCartWhatsAppMessage, buildWhatsAppUrl, formatPKR } from '../utils/format';
import { SmartImage } from './SmartImage';

type DrawerView = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer() {
  const {
    items,
    subtotal,
    shippingFee,
    total,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    recordOrder,
  } = useCart();

  const [view, setView] = useState<DrawerView>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);

  const freeShippingRemaining = Math.max(0, STORE_INFO.freeShippingThreshold - subtotal);
  const freeShippingPct = Math.min(100, (subtotal / STORE_INFO.freeShippingThreshold) * 100);

  const handleClose = () => {
    closeCart();
    window.setTimeout(() => {
      setView('bag');
    }, 300);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;

    const order = recordOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      items: items.map((entry) => ({
        name: entry.product.name,
        size: entry.size,
        quantity: entry.quantity,
        price: entry.product.price,
      })),
      total,
      paymentMethod: 'Cash on Delivery',
    });

    setConfirmedOrder(order);
    clearCart();
    setCustomerName('');
    setPhone('');
    setAddress('');
    setView('confirmed');
  };

  const whatsappCheckoutUrl = buildWhatsAppUrl(
    buildCartWhatsAppMessage(
      items.map((i) => ({ product: i.product, size: i.size, quantity: i.quantity })),
      subtotal
    )
  );

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isCartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isCartOpen}
    >
      <div className="absolute inset-0 bg-[#232323]/55" onClick={handleClose} />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute top-0 right-0 bottom-0 flex w-full max-w-[420px] flex-col bg-[#FAF9EC] transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between border-b border-[#E3E1CF] bg-white px-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B3F20]">
            {view === 'bag'
              ? `Shopping Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
              : view === 'checkout'
              ? 'Cash on Delivery Checkout'
              : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center text-[#232323] hover:opacity-65"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {view === 'bag' && items.length > 0 && (
          <div className="border-b border-[#E3E1CF] bg-[#F2F0DC] px-5 py-3">
            <p className="text-[11px] tracking-[0.06em] text-[#3B3F20]">
              {freeShippingRemaining === 0
                ? 'You have unlocked FREE nationwide delivery.'
                : `Add ${formatPKR(freeShippingRemaining)} more for free delivery.`}
            </p>
            <div className="mt-2 h-[2px] w-full bg-[#DCDAC5]">
              <div
                className="h-full bg-[#3B3F20] transition-all duration-300"
                style={{ width: `${freeShippingPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {view === 'confirmed' && confirmedOrder ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center bg-[#3B3F20] text-white">
                <Check className="h-6 w-6 stroke-[1.75]" />
              </div>
              <h3 className="font-editorial mt-5 text-2xl font-semibold text-[#3B3F20]">
                Thank you, {confirmedOrder.customerName}
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#666658]">
                Order #{confirmedOrder.orderNumber} Confirmed
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#4E4E43]">
                Your order is being prepared for dispatch to {confirmedOrder.city}. Payment on delivery:{' '}
                <strong className="tabular-nums text-[#232323]">
                  {formatPKR(confirmedOrder.total)}
                </strong>
                .
              </p>
              <div className="mt-6 w-full border-t border-b border-[#E3E1CF] py-4 text-left text-xs text-[#4E4E43]">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="flex justify-between py-1">
                    <span>
                      {item.name} · UK {item.size} × {item.quantity}
                    </span>
                    <span className="tabular-nums">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full bg-[#3B3F20] py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2C2F17]"
              >
                Continue Shopping
              </button>
            </div>
          ) : view === 'checkout' ? (
            <form id="tk-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setView('bag')}
                className="text-[11px] uppercase tracking-[0.14em] text-[#3B3F20] underline underline-offset-4"
              >
                Back to bag
              </button>
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ayesha Khan"
                  className="w-full border border-[#CFCDBB] bg-white px-3 py-2.5 text-sm text-[#232323] focus:border-[#3B3F20] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX XXXXXXX"
                  className="w-full border border-[#CFCDBB] bg-white px-3 py-2.5 text-sm text-[#232323] focus:border-[#3B3F20] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-[#CFCDBB] bg-white px-3 py-2.5 text-sm text-[#232323] focus:border-[#3B3F20] focus:outline-none"
                >
                  {['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Other City'].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  Delivery Address
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street / Sector / Area"
                  className="w-full border border-[#CFCDBB] bg-white px-3 py-2.5 text-sm text-[#232323] focus:border-[#3B3F20] focus:outline-none"
                />
              </div>
              <div className="border border-[#E3E1CF] bg-white p-3.5 text-xs text-[#4E4E43]">
                <p className="font-medium uppercase tracking-[0.12em] text-[#3B3F20]">
                  Payment: Cash on Delivery (COD)
                </p>
                <p className="mt-1">
                  Pay in cash when your order arrives. Free delivery applies automatically on orders over Rs.10,000.
                </p>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 stroke-[1.25] text-[#8E8E7E]" />
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#3B3F20]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#5B5B4E]">
                Browse our latest authenticated drops from Nike, Adidas, New Balance, and ASICS.
              </p>
              <Link
                to="/shop"
                onClick={handleClose}
                className="mt-6 bg-[#3B3F20] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2C2F17]"
              >
                Shop Sneakers
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E3E1CF]">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-4 py-4 first:pt-0">
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={handleClose}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-[#F5F4EA]"
                  >
                    <SmartImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      containerClassName="h-full w-full"
                      filterClassName={item.product.imageFilterClass}
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={handleClose}
                          className="text-xs font-semibold uppercase tracking-[0.12em] text-[#232323] hover:text-[#3B3F20]"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.size)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1 text-[#7B7B6E] transition-colors hover:text-[#8B2E2E]"
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#666658]">
                        {item.product.brand} · UK {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#D4D2C2] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#232323] hover:bg-[#F2F0DC]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#232323] hover:bg-[#F2F0DC]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          item.product.originalPrice ? 'text-[#8B2E2E]' : 'text-[#232323]'
                        }`}
                      >
                        {formatPKR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {view !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-[#E3E1CF] bg-white px-5 py-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#555548]">
                <span className="uppercase tracking-[0.12em]">Subtotal</span>
                <span className="tabular-nums">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#555548]">
                <span className="uppercase tracking-[0.12em]">Delivery</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'FREE' : formatPKR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EFECE0] pt-2 text-sm font-semibold text-[#232323]">
                <span className="uppercase tracking-[0.12em]">Total</span>
                <span className="tabular-nums">{formatPKR(total)}</span>
              </div>
            </div>

            {view === 'bag' ? (
              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="w-full bg-[#3B3F20] py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2C2F17]"
                >
                  CHECKOUT
                </button>
                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center border border-[#3B3F20] bg-transparent py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
                >
                  CHECKOUT ON WHATSAPP
                </a>
              </div>
            ) : (
              <div className="mt-4">
                <button
                  type="submit"
                  form="tk-checkout-form"
                  className="w-full bg-[#3B3F20] py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2C2F17]"
                >
                  PLACE COD ORDER · {formatPKR(total)}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
