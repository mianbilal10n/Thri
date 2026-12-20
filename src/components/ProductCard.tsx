import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_UK_SIZES, type Product } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { formatPKR, getDiscountPercent } from '../utils/format';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

/**
 * Reusable editorial product card used in carousels, grids, and recommendations.
 */
export function ProductCard({ product, compact = false }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const { addToCart } = useCart();

  const discountPercent = getDiscountPercent(product.originalPrice, product.price);
  const badgeText = discountPercent
    ? product.discountLabel ?? `${discountPercent}% OFF`
    : `${product.condition}/10 CONDITION`;

  const handleAdd = () => {
    if (selectedSize === null) return;
    addToCart(product.id, selectedSize, true);
  };

  return (
    <article className="flex h-full flex-col bg-white">
      {/* Portrait Image + Top-left Maroon Badge */}
      <Link
        to={`/product/${product.slug}`}
        className="group relative block overflow-hidden bg-[#F5F4EA]"
      >
        <SmartImage
          src={product.images[0]}
          alt={`${product.name} by ${product.brand} — ${product.condition}/10 condition`}
          containerClassName="aspect-[3/4] w-full"
          filterClassName={product.imageFilterClass}
          positionClassName={product.imagePositionClass}
          className="group-hover:scale-105"
        />
        <span className="absolute top-2.5 left-2.5 bg-[#8B2E2E] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white sm:text-[10px]">
          {badgeText}
        </span>
      </Link>

      {/* Card Body */}
      <div className={`flex flex-1 flex-col ${compact ? 'p-2.5 sm:p-3' : 'p-3 sm:p-4'}`}>
        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-[#232323] transition-colors hover:text-[#3B3F20] sm:text-xs">
            {product.name}
          </h3>
        </Link>

        {/* Price Row */}
        <div className="mt-1 flex flex-wrap items-baseline gap-2 tabular-nums">
          <span
            className={`text-xs font-semibold sm:text-[13px] ${
              discountPercent ? 'text-[#8B2E2E]' : 'text-[#232323]'
            }`}
          >
            {formatPKR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[11px] text-[#8B8B7E] line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Clean unboxed brand · condition metadata */}
        <p className="mt-1 text-[11px] tracking-[0.04em] text-[#666658]">
          {product.brand}
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span>{product.condition}/10</span>
        </p>

        {/* UK Size Selector (6–12) */}
        <div className="mt-3 grid grid-cols-7 gap-1" role="group" aria-label={`Select UK size for ${product.name}`}>
          {ALL_UK_SIZES.map((size) => {
            const available = product.availableSizes.includes(size);
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                disabled={!available}
                onClick={() => setSelectedSize(isSelected ? null : size)}
                aria-label={`UK size ${size}${available ? '' : ' unavailable'}`}
                aria-pressed={isSelected}
                className={`flex h-7 items-center justify-center border text-[10px] font-medium tabular-nums transition-colors duration-150 ${
                  !available
                    ? 'cursor-not-allowed border-[#E6E4D8] bg-[#F7F6EE] text-[#B5B5A8] line-through'
                    : isSelected
                    ? 'border-[#3B3F20] bg-[#3B3F20] text-white'
                    : 'border-[#D5D3C2] bg-white text-[#232323] hover:border-[#3B3F20]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Primary Rectangular Action Button */}
        <button
          type="button"
          disabled={selectedSize === null}
          onClick={handleAdd}
          className={`mt-3 w-full border py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 sm:text-[11px] ${
            selectedSize === null
              ? 'mt-auto cursor-not-allowed border-[#D4D2C4] bg-transparent text-[#98988A]'
              : 'mt-auto cursor-pointer border-[#3B3F20] bg-[#3B3F20] text-white hover:bg-[#2C2F17]'
          }`}
        >
          {selectedSize === null ? 'SELECT A SIZE' : 'ADD TO BAG'}
        </button>
      </div>
    </article>
  );
}
