import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQS, MEDIA_ASSETS, STORE_INFO } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl, formatPKR } from '../utils/format';
import { SmartImage } from '../components/SmartImage';

function PageFrame({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 border-b border-[#E3E1CF] pb-6 text-center">
        <h1 className="font-editorial text-2xl font-semibold uppercase tracking-[0.16em] text-[#3B3F20] sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#666658]">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </main>
  );
}

export function AboutPage() {
  return (
    <PageFrame title="About Thrift Kicks" subtitle={STORE_INFO.city}>
      <SmartImage
        src={MEDIA_ASSETS.essentialsBanner}
        alt="Thrift Kicks curated vintage sneakers on travertine stone"
        containerClassName="aspect-[16/9] w-full mb-8"
      />
      <div className="space-y-5 text-sm leading-7 text-[#4E4E43] sm:text-[15px]">
        <p>
          Thrift Kicks was founded to bring authentic, heritage-grade sneakers to Pakistani collectors and everyday wearers without inflated retail prices. Every pair in our archive—from Nike Air Max classics and Adidas terrace suede to New Balance 990s and ASICS performance runners—is individually sourced, authenticated, and restored by hand.
        </p>
        <p>
          Before a sneaker ever reaches our site, it passes a strict physical inspection covering stitch spacing, factory tags, outsole tread, and midsole integrity. Pairs are then deep-cleaned, sanitized, deodorized, and photographed in natural light so you see the exact texture and condition before ordering.
        </p>
        <p>
          Buying pre-loved keeps great craftsmanship in rotation longer. Whether you are building a minimalist daily lineup or chasing a comfortable running pair, our archive drops every week with transparent condition ratings and Cash on Delivery nationwide.
        </p>
      </div>
      <div className="mt-10 text-center">
        <Link
          to="/shop"
          className="inline-block bg-[#3B3F20] px-9 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#2C2F17]"
        >
          Explore The Collection
        </Link>
      </div>
    </PageFrame>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <PageFrame title="Contact Us" subtitle="We typically reply within a few hours">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="space-y-5 text-sm leading-relaxed text-[#4E4E43]">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              WhatsApp Orders &amp; Sizing
            </h2>
            <p className="mt-1">{STORE_INFO.whatsappDisplay}</p>
            <a
              href={buildWhatsAppUrl(STORE_INFO.whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block border border-[#3B3F20] px-5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              Email
            </h2>
            <p className="mt-1">{STORE_INFO.email}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              Instagram
            </h2>
            <p className="mt-1">{STORE_INFO.instagramHandle}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              Support Hours
            </h2>
            <p className="mt-1">Monday – Saturday, 11:00 AM – 9:00 PM PKT</p>
          </div>
        </div>

        <div>
          {sent ? (
            <div className="border border-[#3B3F20] bg-[#F2F0DC] p-6 text-center">
              <p className="font-editorial text-xl text-[#3B3F20]">Message received</p>
              <p className="mt-2 text-sm text-[#4E4E43]">
                Thank you for reaching out. Our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#CFCDBB] bg-white px-3.5 py-2.5 text-sm focus:border-[#3B3F20] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#CFCDBB] bg-white px-3.5 py-2.5 text-sm focus:border-[#3B3F20] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[#CFCDBB] bg-white px-3.5 py-2.5 text-sm focus:border-[#3B3F20] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#3B3F20] py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2C2F17]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </PageFrame>
  );
}

export function ShippingPage() {
  return (
    <PageFrame title="Shipping & Delivery" subtitle="Nationwide delivery across Pakistan">
      <div className="space-y-6 text-sm leading-7 text-[#4E4E43]">
        <section className="border-b border-[#E3E1CF] pb-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
            Delivery Charges
          </h2>
          <p className="mt-2">
            Orders above <strong>Rs.10,000</strong> qualify for free nationwide delivery. For orders under Rs.10,000, a flat shipping rate of <strong>Rs.350</strong> applies across Pakistan.
          </p>
        </section>
        <section className="border-b border-[#E3E1CF] pb-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
            Estimated Transit Times
          </h2>
          <p className="mt-2">
            Lahore: 1–2 working days. Karachi, Islamabad, Rawalpindi, Faisalabad, Multan &amp; Peshawar: 3–5 working days. Remote towns: 5–7 working days via tracked courier partners.
          </p>
        </section>
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
            Cash on Delivery (COD)
          </h2>
          <p className="mt-2">
            Pay comfortably in cash upon parcel arrival. Orders are confirmed via WhatsApp before dispatch to prevent missed deliveries.
          </p>
        </section>
      </div>
    </PageFrame>
  );
}

export function ReturnsPage() {
  return (
    <PageFrame title="Return & Exchange" subtitle="7-day exchange policy">
      <div className="space-y-6 text-sm leading-7 text-[#4E4E43]">
        <section className="border-b border-[#E3E1CF] pb-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
            Eligibility
          </h2>
          <p className="mt-2">
            Because thrifted sneakers are often single-pair finds, we gladly offer size exchanges or store credit within 7 days of delivery. Items must be unworn outdoors and returned in the exact cleaned condition shipped.
          </p>
        </section>
        <section className="border-b border-[#E3E1CF] pb-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
            How to Start an Exchange
          </h2>
          <p className="mt-2">
            Message our team on WhatsApp ({STORE_INFO.whatsappDisplay}) with your order number and a quick photo of the pair. We will help you reserve an alternate size or issue store credit valid for 6 months.
          </p>
        </section>
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
            Return Shipping
          </h2>
          <p className="mt-2">
            If we made an error with the size or condition note, Thrift Kicks covers return courier charges completely. For preference exchanges, return postage is paid by the customer.
          </p>
        </section>
      </div>
    </PageFrame>
  );
}

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <PageFrame title="Frequently Asked Questions" subtitle="Authenticity, cleaning, sizing & delivery">
      <div className="divide-y divide-[#E3E1CF] border-t border-b border-[#E3E1CF]">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#3B3F20] sm:text-[13px]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 stroke-[1.5] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="pb-5 text-sm leading-7 text-[#4E4E43]">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </PageFrame>
  );
}

export function PrivacyPage() {
  return (
    <PageFrame title="Privacy Policy" subtitle="Your information stays respected">
      <div className="space-y-5 text-sm leading-7 text-[#4E4E43]">
        <p>
          Thrift Kicks collects only the details needed to prepare and deliver your sneaker orders—such as your name, phone number, city, and delivery address—when you voluntarily submit them at checkout or via WhatsApp.
        </p>
        <p>
          We never sell or rent customer contact details to third parties. Order records and shopping bag preferences in this storefront are stored locally in your browser so your selections stay ready on your next visit.
        </p>
        <p>
          For any privacy question or to request deletion of contact information, write to {STORE_INFO.email}.
        </p>
      </div>
    </PageFrame>
  );
}

export function AccountPage() {
  const { orders } = useCart();

  return (
    <PageFrame title="My Account" subtitle="Recent orders stored on this device">
      {orders.length === 0 ? (
        <div className="border border-[#E3E1CF] bg-white px-6 py-12 text-center">
          <p className="font-editorial text-xl text-[#3B3F20]">No orders yet</p>
          <p className="mt-2 text-sm text-[#5B5B4E]">
            Once you place a Cash on Delivery order, your receipt summary will appear right here.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block bg-[#3B3F20] px-8 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2C2F17]"
          >
            Browse Sneakers
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order.orderNumber} className="border border-[#E3E1CF] bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFECE0] pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
                    Order #{order.orderNumber}
                  </p>
                  <p className="text-xs text-[#666658]">
                    {order.date} · {order.city} · {order.paymentMethod}
                  </p>
                </div>
                <p className="text-sm font-semibold tabular-nums text-[#232323]">
                  {formatPKR(order.total)}
                </p>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-[#4E4E43]">
                {order.items.map((item, idx) => (
                  <li key={`${item.name}-${idx}`} className="flex justify-between">
                    <span>
                      {item.name} · UK {item.size} × {item.quantity}
                    </span>
                    <span className="tabular-nums">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </PageFrame>
  );
}
