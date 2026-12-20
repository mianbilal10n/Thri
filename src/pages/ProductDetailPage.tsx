import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { ALL_UK_SIZES, PRODUCTS, SIZE_CHART } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
  getDiscountPercent,
} from '../utils/format';
import { ProductCarousel } from '../components/ProductCarousel';
import { SmartImage } from '../components/SmartImage';

type AccordionKey = 'description' | 'authenticity' | 'shipping' | 'returns';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [sizeUnit, setSizeUnit] = useState<'UK' | 'US'>('UK');
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>('description');
  const touchStartX = useRef<number | null>(null);

  const { addToCart } = useCart();

  useEffect(() => {
    setActiveImage(0);
    setSelectedSize(null);
    setShowSizeChart(false);
  }, [product.id]);

  const discountPercent = getDiscountPercent(product.originalPrice, product.price);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category)).slice(
        0,
        8
      ),
    [product]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    if (delta > 40) {
      setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    } else if (delta < -40) {
      setActiveImage((prev) => (prev + 1) % product.images.length);
    }
    touchStartX.current = null;
  };

  const whatsappUrl = buildWhatsAppUrl(buildProductWhatsAppMessage(product, selectedSize));

  const accordions: Array<{ key: AccordionKey; title: string; content: string }> = [
    {
      key: 'description',
      title: 'Description',
      content: `${product.description} Colorway: ${product.colorway}. Condition note: ${product.conditionNote}`,
    },
    {
      key: 'authenticity',
      title: 'Authenticity Guarantee',
      content:
        'Every pair at Thrift Kicks is hand-inspected before listing. We verify stitching density, midsole molds, factory size tags, heel counters, and insoles so you always receive genuine branded footwear.',
    },
    {
      key: 'shipping',
      title: 'Shipping & Delivery',
      content:
        'Free nationwide delivery on orders over Rs.10,000. Standard flat shipping is Rs.350 across Pakistan. Lahore orders deliver in 1–2 business days; Karachi, Islamabad, and other cities in 3–5 business days.',
    },
    {
      key: 'returns',
      title: 'Return & Exchange',
      content:
        'Easy 7-day size exchange or store credit on unworn pairs returned in the same condition received. Message us on WhatsApp with your order number to initiate a quick exchange.',
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-[11px] uppercase tracking-[0.14em] text-[#6B6B5E]">
        <Link to="/" className="hover:text-[#3B3F20]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to={`/shop?brand=${encodeURIComponent(product.brand)}`} className="hover:text-[#3B3F20]">
          {product.brand}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#232323]">{product.name}</span>
      </nav>

      {/* Main Split Gallery + Purchase Module */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Swipeable Image Gallery with Thumbnails */}
        <div className="lg:col-span-7">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative overflow-hidden bg-[#F5F4EA]"
          >
            <SmartImage
              src={product.images[activeImage]}
              alt={`${product.name} view ${activeImage + 1}`}
              priority
              containerClassName="aspect-[3/4] w-full sm:aspect-[4/5]"
              filterClassName={activeImage === 0 ? product.imageFilterClass : ''}
            />
            {discountPercent && (
              <span className="absolute top-3 left-3 bg-[#8B2E2E] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                {product.discountLabel ?? `${discountPercent}% OFF`}
              </span>
            )}
            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length)
                  }
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-[#FAF9EC]/85 text-[#232323] hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((prev) => (prev + 1) % product.images.length)}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-[#FAF9EC]/85 text-[#232323] hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5 stroke-[1.5]" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {product.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                aria-label={`View image ${idx + 1}`}
                className={`overflow-hidden border transition-colors ${
                  idx === activeImage ? 'border-[#3B3F20]' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <SmartImage
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  containerClassName="aspect-[3/4] w-full"
                  filterClassName={idx === 0 ? product.imageFilterClass : ''}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#666658]">
              {product.brand} · {product.gender} · {product.category}
            </p>
            <h1 className="font-editorial mt-2 text-2xl font-semibold uppercase tracking-[0.08em] text-[#232323] sm:text-3xl">
              {product.name}
            </h1>

            {/* Pricing */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span
                className={`text-xl font-semibold ${
                  discountPercent ? 'text-[#8B2E2E]' : 'text-[#232323]'
                }`}
              >
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-[#8B8B7E] line-through">
                    {formatPKR(product.originalPrice)}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#8B2E2E]">
                    Save {discountPercent}%
                  </span>
                </>
              )}
            </div>

            {/* Condition Rating */}
            <div className="mt-5 border-t border-b border-[#E3E1CF] py-4">
              <div className="flex items-baseline justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
                  Condition Rating
                </span>
                <span className="font-semibold tabular-nums text-[#232323]">
                  {product.condition}/10
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4E4E43]">
                {product.conditionNote}
              </p>
            </div>

            {/* Size Selector + UK/US Chart Toggle */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
                  Select {sizeUnit} Size
                </span>
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.12em]">
                  <div className="flex border border-[#CFCDBB]">
                    <button
                      type="button"
                      onClick={() => setSizeUnit('UK')}
                      className={`px-2.5 py-1 ${
                        sizeUnit === 'UK' ? 'bg-[#3B3F20] text-white' : 'bg-white text-[#232323]'
                      }`}
                    >
                      UK
                    </button>
                    <button
                      type="button"
                      onClick={() => setSizeUnit('US')}
                      className={`px-2.5 py-1 ${
                        sizeUnit === 'US' ? 'bg-[#3B3F20] text-white' : 'bg-white text-[#232323]'
                      }`}
                    >
                      US
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSizeChart((prev) => !prev)}
                    className="text-[#3B3F20] underline underline-offset-4 hover:opacity-70"
                  >
                    Size Chart
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-7 gap-2">
                {ALL_UK_SIZES.map((ukSize) => {
                  const available = product.availableSizes.includes(ukSize);
                  const isSelected = selectedSize === ukSize;
                  const row = SIZE_CHART.find((r) => r.uk === ukSize);
                  const displayLabel =
                    sizeUnit === 'UK'
                      ? ukSize
                      : product.gender === 'Women'
                      ? row?.usWomen ?? ukSize + 2
                      : row?.usMen ?? ukSize + 1;

                  return (
                    <button
                      key={ukSize}
                      type="button"
                      disabled={!available}
                      onClick={() => setSelectedSize(ukSize)}
                      className={`flex h-11 items-center justify-center border text-xs font-medium tabular-nums transition-colors ${
                        !available
                          ? 'cursor-not-allowed border-[#E4E2D5] bg-[#F6F5EC] text-[#B3B3A6] line-through'
                          : isSelected
                          ? 'border-[#3B3F20] bg-[#3B3F20] text-white'
                          : 'border-[#CFCDBB] bg-white text-[#232323] hover:border-[#3B3F20]'
                      }`}
                    >
                      {displayLabel}
                    </button>
                  );
                })}
              </div>

              {/* Collapsible Size Chart Table */}
              {showSizeChart && (
                <div className="mt-4 overflow-x-auto border border-[#E3E1CF] bg-white p-3">
                  <table className="w-full text-left text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-[#E3E1CF] text-[10px] uppercase tracking-[0.14em] text-[#3B3F20]">
                        <th className="py-2 pr-3">UK</th>
                        <th className="py-2 pr-3">US Men</th>
                        <th className="py-2 pr-3">US Women</th>
                        <th className="py-2 pr-3">EU</th>
                        <th className="py-2">CM</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1EFE4] text-[#4E4E43]">
                      {SIZE_CHART.map((row) => (
                        <tr key={row.uk}>
                          <td className="py-1.5 pr-3 font-medium text-[#232323]">{row.uk}</td>
                          <td className="py-1.5 pr-3">{row.usMen}</td>
                          <td className="py-1.5 pr-3">{row.usWomen}</td>
                          <td className="py-1.5 pr-3">{row.eu}</td>
                          <td className="py-1.5">{row.cm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-3">
              <button
                type="button"
                disabled={selectedSize === null}
                onClick={() => selectedSize !== null && addToCart(product.id, selectedSize, true)}
                className={`w-full border py-4 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                  selectedSize === null
                    ? 'cursor-not-allowed border-[#D4D2C4] bg-transparent text-[#98988A]'
                    : 'cursor-pointer border-[#3B3F20] bg-[#3B3F20] text-white hover:bg-[#2C2F17]'
                }`}
              >
                {selectedSize === null ? 'SELECT A SIZE' : 'ADD TO BAG'}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center border border-[#3B3F20] bg-transparent py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
              >
                BUY ON WHATSAPP
              </a>
            </div>

            {/* Quiet Service Highlights */}
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-b border-[#E3E1CF] py-4 text-center text-[10px] uppercase tracking-[0.12em] text-[#4E4E43]">
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 stroke-[1.5] text-[#3B3F20]" />
                <span>Authenticated</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-4 w-4 stroke-[1.5] text-[#3B3F20]" />
                <span>COD Nationwide</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RefreshCw className="h-4 w-4 stroke-[1.5] text-[#3B3F20]" />
                <span>7-Day Exchange</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-4 divide-y divide-[#E3E1CF] border-b border-[#E3E1CF]">
              {accordions.map((item) => {
                const isOpen = openAccordion === item.key;
                return (
                  <div key={item.key}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : item.key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-[#3B3F20]"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 stroke-[1.5] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[#4E4E43]">
                        {item.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like Carousel */}
      <section className="mt-16 border-t border-[#E3E1CF] pt-14 lg:mt-24">
        <h2 className="mb-8 text-center text-xl font-semibold uppercase tracking-[0.22em] text-[#3B3F20] sm:text-2xl">
          YOU MAY ALSO LIKE
        </h2>
        <ProductCarousel products={relatedProducts} />
      </section>
    </main>
  );
}
