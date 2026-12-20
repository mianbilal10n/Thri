import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FOOTER_LINK_GROUPS, STORE_INFO } from '../config/storeConfig';
import { useCart } from '../context/CartContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useCart();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to Thrift Kicks drops');
  };

  return (
    <footer className="border-t border-[#E6E4D4] bg-[#FAF9EC] text-[#232323]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Small Email Signup Line */}
        <div className="mb-12 border-b border-[#E3E1CF] pb-8 md:flex md:items-end md:justify-between md:gap-8">
          <div className="mb-4 md:mb-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B3F20]">
              Early Access to Drops
            </p>
            <p className="mt-1 text-xs text-[#5B5B4E]">
              Weekly archive arrivals straight to your inbox.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            {subscribed ? (
              <p className="text-xs uppercase tracking-[0.14em] text-[#3B3F20]">
                Thank you — you are on the list.
              </p>
            ) : (
              <div className="flex items-center border-b border-[#3B3F20]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for footer signup"
                  className="w-full bg-transparent py-2.5 text-xs tracking-[0.06em] text-[#232323] placeholder:text-[#787868] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-[#3B3F20] transition-transform hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Two-column link groups on mobile, four columns on desktop */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:gap-x-10">
          {/* About */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              {FOOTER_LINK_GROUPS.about.heading}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINK_GROUPS.about.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs tracking-[0.04em] text-[#4E4E43] transition-colors hover:text-[#3B3F20] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              {FOOTER_LINK_GROUPS.shop.heading}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINK_GROUPS.shop.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs tracking-[0.04em] text-[#4E4E43] transition-colors hover:text-[#3B3F20] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Need Help */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              {FOOTER_LINK_GROUPS.help.heading}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINK_GROUPS.help.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs tracking-[0.04em] text-[#4E4E43] transition-colors hover:text-[#3B3F20] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
              {FOOTER_LINK_GROUPS.connect.heading}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINK_GROUPS.connect.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.04em] text-[#4E4E43] transition-colors hover:text-[#3B3F20] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Customer Service & Copyright */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#E3E1CF] pt-7 text-[11px] tracking-[0.08em] text-[#5B5B4E] sm:flex-row sm:items-center sm:justify-between">
          <p className="uppercase">
            Customer Service · WhatsApp {STORE_INFO.whatsappDisplay}
          </p>
          <p>{STORE_INFO.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
