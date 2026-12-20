import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X, ArrowRight } from 'lucide-react';
import { DRAWER_NAV_LINKS, PRODUCTS, STORE_INFO } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../utils/format';
import { SmartImage } from './SmartImage';

export function Header() {
  const {
    itemCount,
    isMenuOpen,
    isSearchOpen,
    openMenu,
    closeMenu,
    openSearch,
    closeSearch,
    openCart,
  } = useCart();

  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return PRODUCTS.slice(0, 4);
    }
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.colorway.toLowerCase().includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
    );
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <>
      <div className="sticky top-0 z-30">
        {/* 1. Announcement bar */}
        <div className="bg-[#3B3F20] px-3 py-2 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-white sm:text-[11px]">
          <p className="truncate">{STORE_INFO.announcementText}</p>
        </div>

        {/* 2. Sticky Header */}
        <header className="border-b border-[#E6E4D4] bg-white">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-10">
            {/* Left zone: Menu & Search */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={openMenu}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center text-[#232323] transition-opacity hover:opacity-65"
              >
                <Menu className="h-5 w-5 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search sneakers"
                className="flex h-10 w-10 items-center justify-center text-[#232323] transition-opacity hover:opacity-65"
              >
                <Search className="h-[19px] w-[19px] stroke-[1.5]" />
              </button>
            </div>

            {/* Center zone: Brand Wordmark */}
            <Link
              to="/"
              className="font-editorial whitespace-nowrap shrink-0 text-[18px] font-bold tracking-[0.06em] text-black sm:text-[22px] lg:text-[24px]"
            >
              {STORE_INFO.brandName}
            </Link>

            {/* Right zone: Account & Shopping Bag */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                to="/account"
                aria-label="My account"
                className="flex h-10 w-10 items-center justify-center text-[#232323] transition-opacity hover:opacity-65"
              >
                <User className="h-[19px] w-[19px] stroke-[1.5]" />
              </Link>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Shopping bag with ${itemCount} items`}
                className="relative flex h-10 w-10 items-center justify-center text-[#232323] transition-opacity hover:opacity-65"
              >
                <ShoppingBag className="h-[19px] w-[19px] stroke-[1.5]" />
                {itemCount > 0 && (
                  <span className="absolute top-1.5 right-1 flex h-4 min-w-[16px] items-center justify-center bg-[#3B3F20] px-1 text-[9px] font-semibold tabular-nums text-white">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Full-height Slide-In Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div
          className="absolute inset-0 bg-[#232323]/55"
          onClick={closeMenu}
        />
        <nav
          aria-label="Main navigation"
          className={`absolute top-0 bottom-0 left-0 flex w-[84%] max-w-[340px] flex-col bg-white transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-14 items-center justify-between border-b border-[#E6E4D4] px-5">
            <span className="font-editorial text-lg font-bold tracking-[0.06em] text-black">
              {STORE_INFO.brandName}
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[#232323] hover:opacity-65"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="divide-y divide-[#EFECE0]">
              {DRAWER_NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={closeMenu}
                    className={`flex items-center justify-between py-4 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors ${
                      link.label === 'Sale'
                        ? 'text-[#8B2E2E] hover:text-[#6d2222]'
                        : 'text-[#232323] hover:text-[#3B3F20]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 stroke-[1.25] opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#E6E4D4] bg-[#FAF9EC] px-5 py-5 text-[11px] uppercase tracking-[0.14em] text-[#3B3F20]">
            <p className="mb-2 font-medium">Customer Service</p>
            <p className="text-[#545448] normal-case tracking-normal text-xs">
              WhatsApp: {STORE_INFO.whatsappDisplay}
            </p>
            <div className="mt-4 flex gap-4 text-[10px]">
              <Link to="/about" onClick={closeMenu} className="underline underline-offset-4">
                About
              </Link>
              <Link to="/shipping" onClick={closeMenu} className="underline underline-offset-4">
                Shipping
              </Link>
              <Link to="/faq" onClick={closeMenu} className="underline underline-offset-4">
                FAQs
              </Link>
            </div>
          </div>
        </nav>
      </div>

      {/* Full-Width Live Search Overlay */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-250 ${
          isSearchOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isSearchOpen}
      >
        <div
          className="absolute inset-0 bg-[#232323]/55"
          onClick={closeSearch}
        />
        <div
          className={`relative w-full border-b border-[#E6E4D4] bg-[#FAF9EC] transition-transform duration-300 ease-out ${
            isSearchOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 border-b border-[#3B3F20] pb-3">
              <Search className="h-5 w-5 shrink-0 stroke-[1.5] text-[#3B3F20]" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Nike, Adidas, New Balance, running..."
                aria-label="Search sneakers"
                className="w-full bg-transparent text-sm tracking-[0.04em] text-[#232323] placeholder:text-[#787868] focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#666658] hover:text-[#232323]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center text-[#232323] hover:opacity-65"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </form>

            <div className="mt-5 max-h-[65vh] overflow-y-auto">
              <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#5c5c4e]">
                <span>
                  {query.trim()
                    ? `${filteredProducts.length} Result${filteredProducts.length === 1 ? '' : 's'}`
                    : 'Popular Picks'}
                </span>
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="text-[#3B3F20] underline underline-offset-4 hover:opacity-70"
                >
                  View All
                </button>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#555548]">
                    No sneakers matched &ldquo;{query}&rdquo;. Try Nike, Adidas, ASICS, or Retro.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {filteredProducts.slice(0, 8).map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={closeSearch}
                      className="group block bg-white"
                    >
                      <SmartImage
                        src={product.images[0]}
                        alt={product.name}
                        containerClassName="aspect-[3/4] w-full"
                        filterClassName={product.imageFilterClass}
                        positionClassName={product.imagePositionClass}
                        className="group-hover:scale-105"
                      />
                      <div className="p-2.5">
                        <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-[#232323]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#666658]">
                          {product.brand} · {product.condition}/10
                        </p>
                        <p
                          className={`mt-1 text-xs font-medium tabular-nums ${
                            product.originalPrice ? 'text-[#8B2E2E]' : 'text-[#232323]'
                          }`}
                        >
                          {formatPKR(product.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
