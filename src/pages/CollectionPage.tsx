import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_BRANDS,
  ALL_UK_SIZES,
  PRODUCTS,
  type SneakerBrand,
} from '../config/storeConfig';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under8k', label: 'Under Rs.8,000' },
  { id: '8k-11k', label: 'Rs.8,000 – Rs.11,000' },
  { id: 'over11k', label: 'Above Rs.11,000' },
] as const;

const CONDITION_OPTIONS = [
  { id: 'all', label: 'Any Condition' },
  { id: '9', label: '9/10 & Above' },
  { id: '8.5', label: '8.5/10 & Above' },
] as const;

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const initialBrand = searchParams.get('brand') as SneakerBrand | null;
  const queryText = searchParams.get('q') ?? '';
  const genderFilter = searchParams.get('gender');
  const categoryFilter = searchParams.get('category');
  const saleOnlyParam = searchParams.get('sale') === 'true';
  const filterParam = searchParams.get('filter');
  const tagParam = searchParams.get('tag');
  const maxPriceParam = searchParams.get('maxPrice');

  const [selectedBrands, setSelectedBrands] = useState<SneakerBrand[]>(
    initialBrand && ALL_BRANDS.includes(initialBrand) ? [initialBrand] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<(typeof PRICE_RANGES)[number]['id']>(
    maxPriceParam === '8000' ? 'under8k' : 'all'
  );
  const [minCondition, setMinCondition] = useState<(typeof CONDITION_OPTIONS)[number]['id']>('all');
  const [saleOnly, setSaleOnly] = useState(saleOnlyParam);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useEffect(() => {
    const brandParam = searchParams.get('brand') as SneakerBrand | null;
    setSelectedBrands(
      brandParam && ALL_BRANDS.includes(brandParam) ? [brandParam] : []
    );
    setPriceRange(searchParams.get('maxPrice') === '8000' ? 'under8k' : 'all');
    setSaleOnly(searchParams.get('sale') === 'true');
  }, [searchParams]);

  const toggleBrand = (brand: SneakerBrand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleSize = (size: number) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetAllFilters = () => {
    setSelectedBrands([]);
    setSelectedSizes([]);
    setPriceRange('all');
    setMinCondition('all');
    setSaleOnly(false);
    setSortBy('newest');
    setSearchParams({});
  };

  const activeFilterCount =
    selectedBrands.length +
    selectedSizes.length +
    (priceRange !== 'all' ? 1 : 0) +
    (minCondition !== 'all' ? 1 : 0) +
    (saleOnly ? 1 : 0);

  const pageHeading = useMemo(() => {
    if (queryText) return `Search: "${queryText}"`;
    if (saleOnlyParam) return 'WINTER SALE';
    if (initialBrand) return initialBrand.toUpperCase();
    if (genderFilter) return `${genderFilter.toUpperCase()}'S SNEAKERS`;
    if (categoryFilter) return categoryFilter.toUpperCase();
    if (filterParam === 'new') return 'NEW ARRIVALS';
    if (filterParam === 'best') return 'BEST SELLERS';
    if (tagParam === 'winter') return 'WINTER FITS';
    if (maxPriceParam === '8000') return 'UNDER Rs.8,000';
    return 'ALL SNEAKERS';
  }, [queryText, saleOnlyParam, initialBrand, genderFilter, categoryFilter, filterParam, tagParam, maxPriceParam]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (queryText.trim()) {
      const q = queryText.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.colorway.toLowerCase().includes(q)
      );
    }

    if (genderFilter) {
      result = result.filter((p) => p.gender === genderFilter || p.gender === 'Unisex');
    }

    if (categoryFilter) {
      result = result.filter((p) => p.category === categoryFilter);
    }

    if (filterParam === 'new') {
      result = result.filter((p) => p.isNewArrival);
    } else if (filterParam === 'best') {
      result = result.filter((p) => p.isBestSeller);
    }

    if (tagParam) {
      result = result.filter((p) => p.tags.includes(tagParam));
    }

    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        selectedSizes.some((size) => p.availableSizes.includes(size))
      );
    }

    if (priceRange === 'under8k') {
      result = result.filter((p) => p.price < 8000);
    } else if (priceRange === '8k-11k') {
      result = result.filter((p) => p.price >= 8000 && p.price <= 11000);
    } else if (priceRange === 'over11k') {
      result = result.filter((p) => p.price > 11000);
    }

    if (minCondition === '9') {
      result = result.filter((p) => p.condition >= 9);
    } else if (minCondition === '8.5') {
      result = result.filter((p) => p.condition >= 8.5);
    }

    if (saleOnly) {
      result = result.filter((p) => typeof p.originalPrice === 'number' && p.originalPrice > p.price);
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    }

    return result;
  }, [
    queryText,
    genderFilter,
    categoryFilter,
    filterParam,
    tagParam,
    selectedBrands,
    selectedSizes,
    priceRange,
    minCondition,
    saleOnly,
    sortBy,
  ]);

  const filterPanelContent = (
    <div className="space-y-7">
      {/* Brands */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
          Brand
        </h3>
        <div className="space-y-2">
          {ALL_BRANDS.map((brand) => {
            const active = selectedBrands.includes(brand);
            return (
              <label key={brand} className="flex cursor-pointer items-center gap-2.5 text-xs text-[#232323]">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleBrand(brand)}
                  className="h-4 w-4 accent-[#3B3F20]"
                />
                <span>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* UK Size */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
          UK Size
        </h3>
        <div className="grid grid-cols-4 gap-1.5">
          {ALL_UK_SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`border py-2 text-xs font-medium tabular-nums transition-colors ${
                  active
                    ? 'border-[#3B3F20] bg-[#3B3F20] text-white'
                    : 'border-[#D5D3C2] bg-white text-[#232323] hover:border-[#3B3F20]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
          Price
        </h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="flex cursor-pointer items-center gap-2.5 text-xs text-[#232323]">
              <input
                type="radio"
                name="price-range"
                checked={priceRange === range.id}
                onChange={() => setPriceRange(range.id)}
                className="h-4 w-4 accent-[#3B3F20]"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B3F20]">
          Condition
        </h3>
        <div className="space-y-2">
          {CONDITION_OPTIONS.map((option) => (
            <label key={option.id} className="flex cursor-pointer items-center gap-2.5 text-xs text-[#232323]">
              <input
                type="radio"
                name="condition"
                checked={minCondition === option.id}
                onChange={() => setMinCondition(option.id)}
                className="h-4 w-4 accent-[#3B3F20]"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sale toggle */}
      <label className="flex cursor-pointer items-center gap-2.5 border-t border-[#E3E1CF] pt-5 text-xs font-medium uppercase tracking-[0.12em] text-[#8B2E2E]">
        <input
          type="checkbox"
          checked={saleOnly}
          onChange={(e) => setSaleOnly(e.target.checked)}
          className="h-4 w-4 accent-[#8B2E2E]"
        />
        <span>Sale Items Only</span>
      </label>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full border border-[#3B3F20] py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
        >
          Clear Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Header */}
      <div className="border-b border-[#E3E1CF] pb-6 text-center">
        <h1 className="font-editorial text-2xl font-semibold uppercase tracking-[0.18em] text-[#3B3F20] sm:text-4xl">
          {pageHeading}
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#666658] tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Pair' : 'Pairs'} Available
        </p>
      </div>

      {/* Mobile Filter Bar & Sort */}
      <div className="mt-5 flex items-center justify-between gap-3 border-b border-[#E3E1CF] pb-4 lg:justify-end">
        <button
          type="button"
          onClick={() => setIsFilterSheetOpen(true)}
          className="flex items-center gap-2 border border-[#3B3F20] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#3B3F20] lg:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
        </button>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="hidden text-[11px] uppercase tracking-[0.14em] text-[#666658] sm:inline">
            Sort By
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border border-[#CFCDBB] bg-white px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[#232323] focus:border-[#3B3F20] focus:outline-none"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Desktop Sidebar + Grid (2 cols mobile, 4 cols desktop) */}
      <div className="mt-8 lg:grid lg:grid-cols-[220px_1fr] lg:gap-10">
        <aside className="hidden lg:block">{filterPanelContent}</aside>

        <div>
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-editorial text-xl text-[#3B3F20]">
                No sneakers match those filters.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 border border-[#3B3F20] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B3F20] transition-colors hover:bg-[#3B3F20] hover:text-white"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} compact />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom-Sheet Filter Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 lg:hidden ${
          isFilterSheetOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isFilterSheetOpen}
      >
        <div
          className="absolute inset-0 bg-[#232323]/55"
          onClick={() => setIsFilterSheetOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter sneakers"
          className={`absolute inset-x-0 bottom-0 flex max-h-[82vh] flex-col bg-[#FAF9EC] transition-transform duration-300 ease-out ${
            isFilterSheetOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E3E1CF] bg-white px-5 py-3.5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3B3F20]">
              Filters
            </h2>
            <button
              type="button"
              onClick={() => setIsFilterSheetOpen(false)}
              aria-label="Close filters"
              className="flex h-9 w-9 items-center justify-center text-[#232323]"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{filterPanelContent}</div>
          <div className="border-t border-[#E3E1CF] bg-white px-5 py-3.5">
            <button
              type="button"
              onClick={() => setIsFilterSheetOpen(false)}
              className="w-full bg-[#3B3F20] py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
