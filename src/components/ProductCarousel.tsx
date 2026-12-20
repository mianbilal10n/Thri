import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../config/storeConfig';
import { ProductCard } from './ProductCard';

interface ProductCarouselProps {
  products: Product[];
}

/**
 * Horizontal scroll-snap carousel with a thin scrollbar-style progress bar underneath.
 */
export function ProductCarousel({ products }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [thumbWidthPct, setThumbWidthPct] = useState(35);

  const updateProgress = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const widthPct = scrollWidth > 0 ? Math.min(100, (clientWidth / scrollWidth) * 100) : 100;
    setThumbWidthPct(widthPct);
    setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
  };

  useEffect(() => {
    updateProgress();
    const handleResize = () => updateProgress();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [products]);

  const scrollByCards = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.78, behavior: 'smooth' });
  };

  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-[#5B5B4E]">
        No pairs currently available in this selection.
      </p>
    );
  }

  return (
    <div className="relative">
      {/* Desktop arrow controls */}
      <div className="hidden lg:block">
        <button
          type="button"
          onClick={() => scrollByCards(-1)}
          aria-label="Scroll products left"
          className="absolute top-[36%] -left-5 z-10 flex h-10 w-10 items-center justify-center border border-[#D8D6C6] bg-[#FAF9EC]/95 text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCards(1)}
          aria-label="Scroll products right"
          className="absolute top-[36%] -right-5 z-10 flex h-10 w-10 items-center justify-center border border-[#D8D6C6] bg-[#FAF9EC]/95 text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.5]" />
        </button>
      </div>

      {/* Scroll-snap row */}
      <div
        ref={scrollRef}
        onScroll={updateProgress}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:gap-4 lg:gap-5"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[74%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[24%]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Thin scrollbar-style progress indicator */}
      <div className="mt-5 h-[2px] w-full bg-[#DFDDCC]" aria-hidden="true">
        <div
          className="h-full bg-[#3B3F20] transition-transform duration-150"
          style={{
            width: `${thumbWidthPct}%`,
            transform: `translateX(${
              thumbWidthPct < 100
                ? scrollProgress * ((100 - thumbWidthPct) / thumbWidthPct) * 100
                : 0
            }%)`,
          }}
        />
      </div>
    </div>
  );
}
