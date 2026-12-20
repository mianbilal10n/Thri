import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ESSENTIALS_BANNER,
  HERO_SLIDES,
  LOOKBOOK_TILES,
  PRODUCTS,
  TRENDING_EDIT_TILES,
  TRENDING_TABS,
} from '../config/storeConfig';
import { ProductCarousel } from '../components/ProductCarousel';
import { SmartImage } from '../components/SmartImage';
import { useCart } from '../context/CartContext';

const HERO_INTERVAL_MS = 5000;

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<(typeof TRENDING_TABS)[number]['id']>('new');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const { showToast } = useCart();

  // Auto-advance hero every 5 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 45) {
      setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    } else if (delta < -45) {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }
    touchStartX.current = null;
  };

  const trendingProducts = useMemo(() => {
    if (activeTab === 'new') {
      return PRODUCTS.filter((p) => p.isNewArrival);
    }
    return PRODUCTS.filter((p) => p.brand === activeTab);
  }, [activeTab]);

  const saleProducts = useMemo(() => {
    return PRODUCTS.filter((p) => typeof p.originalPrice === 'number' && p.originalPrice > p.price);
  }, []);

  const viewMoreLink =
    activeTab === 'new'
      ? '/shop?filter=new'
      : `/shop?brand=${encodeURIComponent(activeTab)}`;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    showToast('Welcome to the Thrift Kicks Circle');
  };

  return (
    <main>
      {/* 3. Hero Slider (4 full-width slides, auto-play 5s, swipeable, 4 progress bars) */}
      <section
        aria-label="Featured campaigns"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full overflow-hidden bg-[#232323]"
      >
        <div className="relative h-[520px] w-full sm:h-[600px] lg:h-[680px]">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeSlide;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                }`}
              >
                <SmartImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  priority={index === 0}
                  containerClassName="h-full w-full bg-[#232323]"
                  filterClassName={slide.imageFilterClass}
                  positionClassName={slide.imagePositionClass}
                />
                {/* Dark charcoal gradient overlay at the bottom for strong legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#232323]/92 via-[#232323]/42 to-[#232323]/15"
                />

                <div className="absolute inset-x-0 bottom-14 mx-auto flex max-w-4xl flex-col items-center px-6 text-center text-white sm:bottom-16">
                  <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-white/90 sm:text-xs">
                    {slide.kicker}
                  </p>
                  <h1 className="mt-2.5 text-balance text-[32px] font-semibold uppercase leading-[1.08] tracking-[0.12em] sm:text-[46px] lg:text-[58px]">
                    {slide.headline}
                  </h1>
                  <div className="my-4 h-px w-14 bg-white/70" aria-hidden="true" />
                  <p className="font-editorial text-[30px] italic leading-none text-white sm:text-[40px] lg:text-[46px]">
                    {slide.brandLine}
                  </p>
                  <Link
                    to={slide.ctaLink}
                    className="mt-6 border border-white/90 bg-transparent px-7 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-[#232323]"
                  >
                    {slide.ctaLabel}
                  </Link>
                </div>
              </div>
            );
          })}

          {/* 4 Thin Horizontal Progress Bars */}
          <div
            className="absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-md items-center gap-2 px-6"
            role="tablist"
            aria-label="Hero slide pagination"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${index + 1}: ${slide.headline}`}
                  onClick={() => setActiveSlide(index)}
                  className="group relative flex-1 py-2"
                >
                  <span className="block h-[2px] w-full bg-white/35 transition-colors group-hover:bg-white/60">
                    <span
                      className={`block h-full bg-white transition-all duration-500 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TRENDING NOW Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <h2 className="text-center text-xl font-semibold uppercase tracking-[0.24em] text-[#3B3F20] sm:text-2xl lg:text-[28px]">
          TRENDING NOW
        </h2>

        {/* Scrollable underlined text tabs */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-6 overflow-x-auto border-b border-[#E3E1CF] pb-px sm:justify-center sm:gap-9"
          role="tablist"
          aria-label="Filter trending sneakers by brand"
        >
          {TRENDING_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap shrink-0 border-b-2 pb-3 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors sm:text-xs ${
                  isActive
                    ? 'border-[#3B3F20] text-[#3B3F20]'
                    : 'border-transparent text-[#6B6B5E] hover:text-[#232323]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Carousel */}
        <div className="mt-8">
          <ProductCarousel products={trendingProducts} />
        </div>

        {/* Outlined VIEW MORE button */}
        <div className="mt-9 text-center">
          <Link
            to={viewMoreLink}
            className="inline-block border border-[#3B3F20] bg-transparent px-10 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#3B3F20] transition-colors duration-200 hover:bg-[#3B3F20] hover:text-white"
          >
            VIEW MORE
          </Link>
        </div>
      </section>

      {/* 5. Feature Banner: THE ESSENTIALS */}
      <section className="relative w-full overflow-hidden bg-[#232323]">
        <div className="relative h-[460px] w-full sm:h-[520px] lg:h-[560px]">
          <SmartImage
            src={ESSENTIALS_BANNER.image}
            alt={ESSENTIALS_BANNER.imageAlt}
            containerClassName="h-full w-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#232323]/48"
          />
          <div className="absolute inset-0 mx-auto flex max-w-2xl flex-col items-center justify-center px-6 text-center text-white">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/90">
              {ESSENTIALS_BANNER.kicker}
            </p>
            <h2 className="font-editorial mt-3 text-balance text-3xl font-semibold uppercase tracking-[0.12em] sm:text-5xl">
              {ESSENTIALS_BANNER.headline}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed tracking-[0.02em] text-white/90 sm:text-[15px]">
              {ESSENTIALS_BANNER.description}
            </p>
            <Link
              to={ESSENTIALS_BANNER.ctaLink}
              className="mt-7 bg-[#3B3F20] px-9 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-[#2C2F17]"
            >
              {ESSENTIALS_BANNER.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SALE Section (Maroon heading + discounted items carousel) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="text-center">
          <h2 className="text-xl font-semibold uppercase tracking-[0.26em] text-[#8B2E2E] sm:text-2xl lg:text-[28px]">
            SALE
          </h2>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#666658]">
            Up to 30% off curated archive pairs
          </p>
        </div>

        <div className="mt-8">
          <ProductCarousel products={saleProducts} />
        </div>

        <div className="mt-9 text-center">
          <Link
            to="/shop?sale=true"
            className="inline-block border border-[#3B3F20] bg-transparent px-10 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#3B3F20] transition-colors duration-200 hover:bg-[#3B3F20] hover:text-white"
          >
            SHOP ALL SALE
          </Link>
        </div>
      </section>

      {/* 7. THE TRENDING EDIT (2x2 image grid) */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-10 lg:pb-20">
        <h2 className="mb-8 text-center text-xl font-semibold uppercase tracking-[0.24em] text-[#3B3F20] sm:text-2xl lg:text-[28px]">
          THE TRENDING EDIT
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {TRENDING_EDIT_TILES.map((tile) => (
            <Link
              key={tile.id}
              to={tile.link}
              className="group relative block aspect-[4/5] overflow-hidden bg-[#232323] sm:aspect-square lg:aspect-[5/4]"
            >
              <SmartImage
                src={tile.image}
                alt={tile.imageAlt}
                containerClassName="h-full w-full"
                filterClassName={tile.imageFilterClass}
                className="group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#232323]/38 transition-colors duration-300 group-hover:bg-[#232323]/48"
              />
              <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white sm:text-base lg:text-lg">
                  {tile.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. THE LOOKBOOK (2x2 grid of lifestyle images with white outline SHOP NOW) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <h2 className="mb-8 text-center text-xl font-semibold uppercase tracking-[0.24em] text-[#3B3F20] sm:text-2xl lg:text-[28px]">
          THE LOOKBOOK
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {LOOKBOOK_TILES.map((tile) => (
            <div
              key={tile.id}
              className="group relative aspect-[3/4] overflow-hidden bg-[#232323] sm:aspect-[4/5] lg:aspect-[5/4]"
            >
              <SmartImage
                src={tile.image}
                alt={tile.imageAlt}
                containerClassName="h-full w-full"
                filterClassName={tile.imageFilterClass}
                className="group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#232323]/80 via-[#232323]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-5 flex flex-col items-center px-3 text-center sm:bottom-8">
                <h3 className="font-editorial text-lg font-medium uppercase tracking-[0.14em] text-white sm:text-2xl">
                  {tile.title}
                </h3>
                <Link
                  to={tile.link}
                  className="mt-3 border border-white bg-transparent px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-[#232323] sm:px-7 sm:py-2.5 sm:text-[11px]"
                >
                  {tile.ctaLabel ?? 'SHOP NOW'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Newsletter Block */}
      <section className="bg-[#F2F0DC] px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-lg">
          <h2 className="text-lg font-semibold uppercase tracking-[0.24em] text-[#3B3F20] sm:text-xl">
            SUBSCRIBE &amp; SAVE
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E4E43]">
            Join the Thrift Kicks Circle for early access to new drops and member-only offers.
          </p>

          {newsletterSuccess ? (
            <div className="mt-7 border border-[#3B3F20] bg-[#FAF9EC] px-5 py-4 text-xs uppercase tracking-[0.14em] text-[#3B3F20]">
              You are in. Watch your inbox for our next archive drop.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="mt-7 space-y-3 sm:flex sm:gap-0 sm:space-y-0">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="w-full border border-[#3B3F20] bg-[#FAF9EC] px-4 py-3 text-xs tracking-[0.06em] text-[#232323] placeholder:text-[#787868] focus:outline-none sm:flex-1 sm:border-r-0"
              />
              <button
                type="submit"
                className="w-full bg-[#3B3F20] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#2C2F17] sm:w-auto sm:shrink-0"
              >
                JOIN FREE NOW
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
