/**
 * ============================================================================
 * THRIFT KICKS — CENTRAL STORE CONFIGURATION
 * ============================================================================
 * Edit products, banners, image paths, links, and contact details here.
 * To swap in your own sneaker photography later:
 *   1. Place your images in `/public/images/` or `/src/assets/images/`
 *   2. Update the URLs inside `MEDIA_ASSETS` or each product's `images` array.
 */

export type SneakerBrand = 'Nike' | 'Adidas' | 'New Balance' | 'Puma' | 'ASICS' | 'Brooks';
export type GenderCategory = 'Men' | 'Women' | 'Unisex';
export type ShoeCategory = 'Lifestyle' | 'Running' | 'Retro' | 'Classics' | 'Training';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: SneakerBrand;
  gender: GenderCategory;
  category: ShoeCategory;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  condition: number; // Out of 10 (e.g. 9 -> "9/10")
  conditionNote: string;
  colorway: string;
  description: string;
  availableSizes: number[]; // UK sizes from 6 to 12
  images: string[];
  imageFilterClass?: string; // Optional tonal styling so archive shots remain distinct
  imagePositionClass?: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
  tags: string[];
  dateAdded: string; // ISO date string for "Newest" sort
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  brandLine: string;
  ctaLabel: string;
  ctaLink: string;
  image: string;
  imageAlt: string;
  imageFilterClass?: string;
  imagePositionClass?: string;
}

export interface GridTile {
  id: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  link: string;
  image: string;
  imageAlt: string;
  imageFilterClass?: string;
  imagePositionClass?: string;
}

export interface SizeChartRow {
  uk: number;
  usMen: number;
  usWomen: number;
  eu: number;
  cm: number;
}

/**
 * Contact info, policies, and shipping thresholds.
 */
export const STORE_INFO = {
  brandName: 'THRIFT KICKS',
  brandTitleCase: 'Thrift Kicks',
  announcementText: 'WINTER SALE — UP TO 30% OFF · FREE DELIVERY ON ORDERS OVER Rs.10,000',
  freeShippingThreshold: 10000,
  standardShippingFee: 350,
  whatsappRaw: '92XXXXXXXXXX',
  whatsappDisplay: '+92 3XX XXXXXXX',
  whatsappDefaultMessage: 'Hi Thrift Kicks, I want to order a pair.',
  email: 'hello@thriftkicks.pk',
  instagramHandle: '@thriftkicks19',
  city: 'Lahore & Nationwide, Pakistan',
  copyright: '© 2026 Thrift Kicks. All Rights Reserved',
};

/**
 * Local studio photography generated for Thrift Kicks.
 * Replace any path below with your own uploaded product photography.
 */
export const MEDIA_ASSETS = {
  heroMain: '/src/assets/images/hero_editorial_kicks_1797743115470.jpg',
  essentialsBanner: '/src/assets/images/essentials_banner_1797743114940.jpg',
  nikeClassic: '/src/assets/images/shoe_nike_classic_1797743113971.jpg',
  newBalanceGrey: '/src/assets/images/shoe_newbalance_grey_1797743115946.jpg',
  adidasOlive: '/src/assets/images/shoe_adidas_olive_1797743116666.jpg',
  asicsRunner: '/src/assets/images/shoe_asics_runner_1797743116695.jpg',
};

export const ALL_UK_SIZES = [6, 7, 8, 9, 10, 11, 12];

export const ALL_BRANDS: SneakerBrand[] = [
  'Nike',
  'Adidas',
  'New Balance',
  'Puma',
  'ASICS',
  'Brooks',
];

export const TRENDING_TABS = [
  { id: 'new', label: 'New Arrivals' },
  { id: 'Nike', label: 'Nike' },
  { id: 'Adidas', label: 'Adidas' },
  { id: 'New Balance', label: 'New Balance' },
  { id: 'Puma', label: 'Puma' },
  { id: 'ASICS', label: 'ASICS' },
] as const;

export const DRAWER_NAV_LINKS = [
  { label: 'New Arrivals', to: '/shop?filter=new' },
  { label: 'Men', to: '/shop?gender=Men' },
  { label: 'Women', to: '/shop?gender=Women' },
  { label: 'Nike', to: '/shop?brand=Nike' },
  { label: 'Adidas', to: '/shop?brand=Adidas' },
  { label: 'New Balance', to: '/shop?brand=New+Balance' },
  { label: 'Puma', to: '/shop?brand=Puma' },
  { label: 'Sale', to: '/shop?sale=true' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-winter-sale',
    kicker: 'WINTER SALE:',
    headline: 'UP TO 30% OFF',
    brandLine: 'Thrift Kicks',
    ctaLabel: 'SHOP THE SALE',
    ctaLink: '/shop?sale=true',
    image: MEDIA_ASSETS.heroMain,
    imageAlt: 'Authentic vintage leather sneakers styled on dark charcoal stone for the Winter Sale campaign',
    imagePositionClass: 'object-center',
  },
  {
    id: 'slide-new-arrivals',
    kicker: 'FRESH DROP:',
    headline: 'ARCHIVE RUNNERS',
    brandLine: 'Thrift Kicks',
    ctaLabel: 'EXPLORE NEW IN',
    ctaLink: '/shop?filter=new',
    image: MEDIA_ASSETS.essentialsBanner,
    imageAlt: 'Cream and olive suede running sneakers on a travertine bench in warm sunlight',
    imageFilterClass: 'brightness-[0.82] contrast-[1.05]',
    imagePositionClass: 'object-center',
  },
  {
    id: 'slide-terrace-edit',
    kicker: 'CURATED EDIT:',
    headline: 'TERRACE CLASSICS',
    brandLine: 'Thrift Kicks',
    ctaLabel: 'SHOP CLASSICS',
    ctaLink: '/shop?brand=Adidas',
    image: MEDIA_ASSETS.adidasOlive,
    imageAlt: 'Deep olive green suede terrace sneakers with cream stripes and gum sole',
    imageFilterClass: 'brightness-[0.72] contrast-[1.1] saturate-[0.95]',
    imagePositionClass: 'object-center',
  },
  {
    id: 'slide-heritage-grey',
    kicker: 'AUTHENTICATED:',
    headline: 'EVERYDAY ICONS',
    brandLine: 'Thrift Kicks',
    ctaLabel: 'VIEW COLLECTION',
    ctaLink: '/shop?brand=New+Balance',
    image: MEDIA_ASSETS.newBalanceGrey,
    imageAlt: 'Warm stone grey heritage suede running sneakers on minimal studio backdrop',
    imageFilterClass: 'brightness-[0.68] contrast-[1.12] grayscale-[0.2]',
    imagePositionClass: 'object-center',
  },
];

export const ESSENTIALS_BANNER = {
  kicker: 'THE ESSENTIALS',
  headline: 'EVERYDAY COMFORT',
  description:
    'Hand-picked, deep-cleaned, and condition-graded pairs built for long city days across Lahore, Karachi, and Islamabad. Original craftsmanship without retail markups.',
  ctaLabel: 'SHOP SNEAKERS',
  ctaLink: '/shop',
  image: MEDIA_ASSETS.essentialsBanner,
  imageAlt: 'Minimalist cream and olive suede sneakers on travertine stone in morning light',
};

export const TRENDING_EDIT_TILES: GridTile[] = [
  {
    id: 'best-sellers',
    title: 'BEST SELLERS',
    link: '/shop?filter=best',
    image: MEDIA_ASSETS.newBalanceGrey,
    imageAlt: 'Best selling authentic thrifted running sneakers',
    imageFilterClass: 'brightness-[0.78] contrast-[1.06]',
  },
  {
    id: 'nike-classics',
    title: 'NIKE CLASSICS',
    link: '/shop?brand=Nike',
    image: MEDIA_ASSETS.nikeClassic,
    imageAlt: 'Classic vintage Nike low-top leather and suede sneakers',
    imageFilterClass: 'brightness-[0.78] contrast-[1.06]',
  },
  {
    id: 'running-shoes',
    title: 'RUNNING SHOES',
    link: '/shop?category=Running',
    image: MEDIA_ASSETS.asicsRunner,
    imageAlt: 'Metallic silver and ivory mesh retro performance running sneakers',
    imageFilterClass: 'brightness-[0.78] contrast-[1.08]',
  },
  {
    id: 'under-8000',
    title: 'UNDER Rs.8,000',
    link: '/shop?maxPrice=8000',
    image: MEDIA_ASSETS.adidasOlive,
    imageAlt: 'Curated thrifted sneakers priced under 8000 PKR',
    imageFilterClass: 'brightness-[0.76] contrast-[1.08]',
  },
];

export const LOOKBOOK_TILES: GridTile[] = [
  {
    id: 'street-style',
    title: 'STREET STYLE',
    ctaLabel: 'SHOP NOW',
    link: '/shop?category=Lifestyle',
    image: MEDIA_ASSETS.heroMain,
    imageAlt: 'Dark leather low-top sneakers representing street style lookbook',
    imageFilterClass: 'brightness-[0.82] contrast-[1.05]',
  },
  {
    id: 'gym-and-run',
    title: 'GYM AND RUN',
    ctaLabel: 'SHOP NOW',
    link: '/shop?category=Running',
    image: MEDIA_ASSETS.asicsRunner,
    imageAlt: 'Performance mesh running sneakers for gym and road running',
    imageFilterClass: 'brightness-[0.72] grayscale-[0.25] contrast-[1.08]',
  },
  {
    id: 'retro-vibes',
    title: 'RETRO VIBES',
    ctaLabel: 'SHOP NOW',
    link: '/shop?category=Retro',
    image: MEDIA_ASSETS.nikeClassic,
    imageAlt: 'Retro court silhouette sneakers styled for vintage outfits',
    imageFilterClass: 'brightness-[0.72] sepia-[0.22] contrast-[1.06]',
  },
  {
    id: 'winter-fits',
    title: 'WINTER FITS',
    ctaLabel: 'SHOP NOW',
    link: '/shop?tag=winter',
    image: MEDIA_ASSETS.essentialsBanner,
    imageAlt: 'Olive and cream suede sneakers paired with neutral winter tones',
    imageFilterClass: 'brightness-[0.78] contrast-[1.05]',
  },
];

/**
 * 16 Authentic Thrifted Branded Sneakers (PKR 4,500 – Rs.14,000).
 * 6 discounted items (~1/3) appear automatically in the SALE carousel.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'tk-001',
    slug: 'nike-air-max-90-cream-burgundy',
    name: 'NIKE AIR MAX 90',
    brand: 'Nike',
    gender: 'Men',
    category: 'Classics',
    price: 8962.5,
    originalPrice: 11950,
    discountLabel: '25% OFF',
    condition: 9,
    conditionNote: 'Lightly worn, deep-cleaned and inspected. Crisp midsole and clean suede panels.',
    colorway: 'Sail / Charcoal / Muted Burgundy',
    description:
      'An iconic silhouette featuring layered leather and soft suede overlays with responsive heel cushioning. Sourced in near-mint condition with original insoles and minimal outsole wear.',
    availableSizes: [7, 8, 9, 10],
    images: [MEDIA_ASSETS.nikeClassic, MEDIA_ASSETS.heroMain, MEDIA_ASSETS.essentialsBanner],
    imagePositionClass: 'object-center',
    isNewArrival: true,
    isBestSeller: true,
    tags: ['classic', 'winter', 'streetwear'],
    dateAdded: '2026-12-18',
  },
  {
    id: 'tk-002',
    slug: 'new-balance-990v5-stone-grey',
    name: 'NEW BALANCE 990V5',
    brand: 'New Balance',
    gender: 'Unisex',
    category: 'Lifestyle',
    price: 9730,
    originalPrice: 13900,
    discountLabel: '30% OFF',
    condition: 9,
    conditionNote: 'Excellent suede nap, zero heel drag, sanitized and ready to wear.',
    colorway: 'Stone Grey / Cream / Espresso',
    description:
      'Heritage runner craftsmanship blending breathable open-cell mesh with supple pigskin suede. Built with a supportive dual-density midsole for effortless all-day walking.',
    availableSizes: [6, 7, 8, 9, 10, 11],
    images: [MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.essentialsBanner, MEDIA_ASSETS.asicsRunner],
    imagePositionClass: 'object-center',
    isNewArrival: true,
    isBestSeller: true,
    tags: ['comfort', 'winter', 'heritage'],
    dateAdded: '2026-12-17',
  },
  {
    id: 'tk-003',
    slug: 'adidas-gazelle-olive-gum',
    name: 'ADIDAS GAZELLE INDOOR',
    brand: 'Adidas',
    gender: 'Unisex',
    category: 'Retro',
    price: 6930,
    originalPrice: 9900,
    discountLabel: '30% OFF',
    condition: 9.5,
    conditionNote: 'Near deadstock pair. Clean gum outsole and unworn cream lining.',
    colorway: 'Deep Olive / Cream / Gum',
    description:
      'Low-profile terrace staple crafted in velvety olive suede with contrasting cream stripes and a translucent amber gum sole. Pairs effortlessly with relaxed denim and wool trousers.',
    availableSizes: [6, 7, 8, 9],
    images: [MEDIA_ASSETS.adidasOlive, MEDIA_ASSETS.essentialsBanner, MEDIA_ASSETS.heroMain],
    imagePositionClass: 'object-center',
    isNewArrival: true,
    isBestSeller: true,
    tags: ['terrace', 'winter', 'under8000'],
    dateAdded: '2026-12-16',
  },
  {
    id: 'tk-004',
    slug: 'asics-gel-kayano-14-silver',
    name: 'ASICS GEL-KAYANO 14',
    brand: 'ASICS',
    gender: 'Unisex',
    category: 'Running',
    price: 8330,
    originalPrice: 11900,
    discountLabel: '30% OFF',
    condition: 9,
    conditionNote: 'Lightly used on indoor surfaces. Clean mesh toebox and crisp silver overlays.',
    colorway: 'Ivory / Brushed Silver / Forest',
    description:
      'Late-2000s technical runner silhouette combining breathable ivory mesh with structured metallic overlays and shock-absorbing gel cushioning.',
    availableSizes: [7, 8, 9, 10, 11],
    images: [MEDIA_ASSETS.asicsRunner, MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.essentialsBanner],
    imagePositionClass: 'object-center',
    isNewArrival: true,
    isBestSeller: false,
    tags: ['running', 'gym', 'y2k'],
    dateAdded: '2026-12-15',
  },
  {
    id: 'tk-005',
    slug: 'nike-dunk-low-sail-charcoal',
    name: 'NIKE DUNK LOW RETRO',
    brand: 'Nike',
    gender: 'Men',
    category: 'Classics',
    price: 11400,
    condition: 9,
    conditionNote: 'Minimal toe creasing, professionally steamed and leather conditioned.',
    colorway: 'Sail / Slate / Gum',
    description:
      'Clean hardwood-inspired low top finished in smooth tumbled leather and textured suede overlays. Balanced color blocking makes it a dependable daily rotation pair.',
    availableSizes: [8, 9, 10, 11, 12],
    images: [MEDIA_ASSETS.nikeClassic, MEDIA_ASSETS.heroMain, MEDIA_ASSETS.adidasOlive],
    imageFilterClass: 'contrast-[1.06] saturate-[0.82]',
    isNewArrival: true,
    isBestSeller: true,
    tags: ['classic', 'streetwear'],
    dateAdded: '2026-12-14',
  },
  {
    id: 'tk-006',
    slug: 'adidas-samba-og-forest-cream',
    name: 'ADIDAS SAMBA OG',
    brand: 'Adidas',
    gender: 'Women',
    category: 'Retro',
    price: 8800,
    condition: 9.5,
    conditionNote: 'Tried on once indoors. Clean interior tag and full tread depth.',
    colorway: 'Moss / Off-White / Gum',
    description:
      'Timeless slim indoor court shoe updated in rich earth tones. Soft suede T-toe reinforcement and grippy gum rubber sole deliver sharp street versatility.',
    availableSizes: [6, 7, 8],
    images: [MEDIA_ASSETS.adidasOlive, MEDIA_ASSETS.essentialsBanner, MEDIA_ASSETS.nikeClassic],
    imageFilterClass: 'brightness-[1.04] saturate-[0.9]',
    isNewArrival: true,
    isBestSeller: false,
    tags: ['retro', 'terrace', 'winter'],
    dateAdded: '2026-12-13',
  },
  {
    id: 'tk-007',
    slug: 'new-balance-574-warm-taupe',
    name: 'NEW BALANCE 574 CORE',
    brand: 'New Balance',
    gender: 'Men',
    category: 'Lifestyle',
    price: 7200,
    condition: 8.5,
    conditionNote: 'Gently worn, clean midsole, strong heel counter and fresh laces.',
    colorway: 'Warm Taupe / Bone / Bark',
    description:
      'Balanced off-road heritage trainer with ENCAP midsole support. Warm neutral suede panels make this a versatile staple under Rs.8,000.',
    availableSizes: [7, 8, 9, 10, 11],
    images: [MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.adidasOlive, MEDIA_ASSETS.heroMain],
    imageFilterClass: 'sepia-[0.14] contrast-[1.04]',
    isNewArrival: false,
    isBestSeller: true,
    tags: ['under8000', 'winter', 'comfort'],
    dateAdded: '2026-12-11',
  },
  {
    id: 'tk-008',
    slug: 'puma-suede-classic-espresso',
    name: 'PUMA SUEDE CLASSIC',
    brand: 'Puma',
    gender: 'Unisex',
    category: 'Retro',
    price: 4900,
    originalPrice: 7000,
    discountLabel: '30% OFF',
    condition: 8.5,
    conditionNote: 'Even suede wear throughout, fully brushed and sanitized inside out.',
    colorway: 'Espresso / Chalk',
    description:
      'A quintessential low-cut archive sneaker rendered in full brushed suede with a durable cupsole. Lightweight, understated, and priced right for everyday rotation.',
    availableSizes: [6, 7, 8, 9, 10],
    images: [MEDIA_ASSETS.heroMain, MEDIA_ASSETS.adidasOlive, MEDIA_ASSETS.nikeClassic],
    imageFilterClass: 'brightness-[1.08] contrast-[0.96]',
    isNewArrival: true,
    isBestSeller: false,
    tags: ['under8000', 'retro', 'streetwear'],
    dateAdded: '2026-12-10',
  },
  {
    id: 'tk-009',
    slug: 'asics-gel-1130-chalk-slate',
    name: 'ASICS GEL-1130',
    brand: 'ASICS',
    gender: 'Women',
    category: 'Running',
    price: 7650,
    condition: 9,
    conditionNote: 'Super clean mesh uppers and firm TRUSSTIC shank support.',
    colorway: 'Chalk / Pewter / Charcoal',
    description:
      'Retro stability runner inspired by late-2000s marathon footwear. Airy mesh keeps feet cool in warm Pakistani summers while remaining sleek enough for daily styling.',
    availableSizes: [6, 7, 8, 9],
    images: [MEDIA_ASSETS.asicsRunner, MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.essentialsBanner],
    imageFilterClass: 'brightness-[1.05] saturate-[0.75]',
    isNewArrival: false,
    isBestSeller: true,
    tags: ['running', 'under8000', 'gym'],
    dateAdded: '2026-12-09',
  },
  {
    id: 'tk-010',
    slug: 'brooks-ghost-15-stone-silver',
    name: 'BROOKS GHOST 15',
    brand: 'Brooks',
    gender: 'Men',
    category: 'Running',
    price: 6860,
    originalPrice: 9800,
    discountLabel: '30% OFF',
    condition: 8.5,
    conditionNote: 'Fresh DNA Loft cushioning, minor wear on outer heel tread only.',
    colorway: 'Silver Birch / Charcoal',
    description:
      'Trusted neutral road-running shoe engineered for smooth transitions and plush shock absorption. Ideal for daily walks, treadmill sessions, and long shifts on your feet.',
    availableSizes: [8, 9, 10, 11, 12],
    images: [MEDIA_ASSETS.asicsRunner, MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.heroMain],
    imageFilterClass: 'grayscale-[0.45] contrast-[1.05]',
    isNewArrival: false,
    isBestSeller: false,
    tags: ['running', 'gym', 'under8000'],
    dateAdded: '2026-12-07',
  },
  {
    id: 'tk-011',
    slug: 'nike-cortez-vintage-ivory',
    name: 'NIKE CORTEZ VINTAGE',
    brand: 'Nike',
    gender: 'Women',
    category: 'Retro',
    price: 7800,
    condition: 9,
    conditionNote: 'Clean leather toe, zero separation, refreshed cotton laces.',
    colorway: 'Ivory / Umber / Oxblood',
    description:
      'Track heritage icon featuring a rounded retro toe box, foam wedge midsole, and herringbone rubber outsole. Light on foot with unmistakable editorial appeal.',
    availableSizes: [6, 7, 8],
    images: [MEDIA_ASSETS.nikeClassic, MEDIA_ASSETS.essentialsBanner, MEDIA_ASSETS.adidasOlive],
    imageFilterClass: 'sepia-[0.18] brightness-[1.02]',
    isNewArrival: false,
    isBestSeller: false,
    tags: ['retro', 'under8000', 'classic'],
    dateAdded: '2026-12-06',
  },
  {
    id: 'tk-012',
    slug: 'puma-rs-x-heritage-grey',
    name: 'PUMA RS-X HERITAGE',
    brand: 'Puma',
    gender: 'Men',
    category: 'Lifestyle',
    price: 6450,
    condition: 8.5,
    conditionNote: 'Clean sculpted midsole and firm ankle padding. Fully disinfected.',
    colorway: 'Mist Grey / Putty / Charcoal',
    description:
      'Chunky archival runner mixing layered textiles with bold sculptural cushioning. Built for streetwear comfort without heavy weight.',
    availableSizes: [7, 8, 9, 10, 11],
    images: [MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.asicsRunner, MEDIA_ASSETS.heroMain],
    imageFilterClass: 'grayscale-[0.3] contrast-[1.08]',
    isNewArrival: true,
    isBestSeller: false,
    tags: ['under8000', 'streetwear', 'gym'],
    dateAdded: '2026-12-04',
  },
  {
    id: 'tk-013',
    slug: 'new-balance-2002r-raw-olive',
    name: 'NEW BALANCE 2002R',
    brand: 'New Balance',
    gender: 'Men',
    category: 'Running',
    price: 13500,
    condition: 9.5,
    conditionNote: 'Mint archive pickup. Virtually spotless outsole and original box tissue.',
    colorway: 'Warm Grey / Sage / Cream',
    description:
      'Premium lifestyle runner showcasing layered nubuck overlays, N-ergy gel shock absorption, and Stability Web arch control. Our cleanest collector drop this season.',
    availableSizes: [8, 9, 10, 11],
    images: [MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.essentialsBanner, MEDIA_ASSETS.asicsRunner],
    imageFilterClass: 'contrast-[1.04] saturate-[1.06]',
    isNewArrival: true,
    isBestSeller: true,
    tags: ['winter', 'running', 'premium'],
    dateAdded: '2026-12-03',
  },
  {
    id: 'tk-014',
    slug: 'adidas-spezial-forest-suede',
    name: 'ADIDAS HANDBALL SPEZIAL',
    brand: 'Adidas',
    gender: 'Men',
    category: 'Classics',
    price: 10900,
    condition: 9,
    conditionNote: 'Rich olive suede preserved with protective brush finish.',
    colorway: 'Dark Olive / Ecru / Gum',
    description:
      'Originally built for indoor courts in 1979, now revered as a minimal menswear staple. Features supple suede uppers, cream leather accents, and a flat gum sole.',
    availableSizes: [7, 8, 9, 10, 11, 12],
    images: [MEDIA_ASSETS.adidasOlive, MEDIA_ASSETS.heroMain, MEDIA_ASSETS.essentialsBanner],
    imageFilterClass: 'contrast-[1.08] brightness-[0.96]',
    isNewArrival: false,
    isBestSeller: true,
    tags: ['terrace', 'winter', 'classic'],
    dateAdded: '2026-12-02',
  },
  {
    id: 'tk-015',
    slug: 'brooks-adrenaline-gts-22',
    name: 'BROOKS ADRENALINE GTS',
    brand: 'Brooks',
    gender: 'Women',
    category: 'Training',
    price: 5850,
    condition: 8.5,
    conditionNote: 'Verified authentic, clean interior heel lining, solid tread remaining.',
    colorway: 'Ivory / Ash / Graphite',
    description:
      'Supportive GuideRails running shoe designed to keep excess knee movement in check. Soft cushioned landing for daily cardio and brisk park walks.',
    availableSizes: [6, 7, 8, 9],
    images: [MEDIA_ASSETS.asicsRunner, MEDIA_ASSETS.newBalanceGrey, MEDIA_ASSETS.essentialsBanner],
    imageFilterClass: 'brightness-[1.03] sepia-[0.08]',
    isNewArrival: false,
    isBestSeller: false,
    tags: ['under8000', 'running', 'gym'],
    dateAdded: '2026-11-30',
  },
  {
    id: 'tk-016',
    slug: 'nike-pegasus-39-archive-pack',
    name: 'NIKE PEGASUS 39',
    brand: 'Nike',
    gender: 'Unisex',
    category: 'Running',
    price: 6230,
    originalPrice: 8900,
    discountLabel: '30% OFF',
    condition: 9,
    conditionNote: 'Responsive forefoot air units intact, freshly sanitized mesh upper.',
    colorway: 'Bone / Charcoal / Crimson',
    description:
      'Versatile everyday workhorse runner with dual Zoom Air responsiveness and engineered mesh ventilation. Built to handle quick errands and 5K runs alike.',
    availableSizes: [7, 8, 9, 10],
    images: [MEDIA_ASSETS.nikeClassic, MEDIA_ASSETS.asicsRunner, MEDIA_ASSETS.heroMain],
    imageFilterClass: 'contrast-[1.05] brightness-[0.98]',
    isNewArrival: false,
    isBestSeller: false,
    tags: ['running', 'gym', 'under8000'],
    dateAdded: '2026-11-28',
  },
];

export const SIZE_CHART: SizeChartRow[] = [
  { uk: 6, usMen: 7, usWomen: 8.5, eu: 40, cm: 25 },
  { uk: 7, usMen: 8, usWomen: 9.5, eu: 41, cm: 26 },
  { uk: 8, usMen: 9, usWomen: 10.5, eu: 42.5, cm: 27 },
  { uk: 9, usMen: 10, usWomen: 11.5, eu: 44, cm: 28 },
  { uk: 10, usMen: 11, usWomen: 12.5, eu: 45, cm: 29 },
  { uk: 11, usMen: 12, usWomen: 13.5, eu: 46, cm: 30 },
  { uk: 12, usMen: 13, usWomen: 14.5, eu: 47.5, cm: 31 },
];

export const FOOTER_LINK_GROUPS = {
  about: {
    heading: 'ABOUT THRIFT KICKS',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'FAQs', to: '/faq' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy' },
    ],
  },
  shop: {
    heading: 'SHOP',
    links: [
      { label: 'New Arrivals', to: '/shop?filter=new' },
      { label: "Men's", to: '/shop?gender=Men' },
      { label: "Women's", to: '/shop?gender=Women' },
      { label: 'Sale', to: '/shop?sale=true' },
    ],
  },
  help: {
    heading: 'NEED HELP?',
    links: [
      { label: 'My Account', to: '/account' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Shipping & Delivery', to: '/shipping' },
      { label: 'Return & Exchange', to: '/returns' },
      { label: 'FAQs', to: '/faq' },
    ],
  },
  connect: {
    heading: 'CONNECT',
    links: [
      { label: 'Instagram @thriftkicks19', href: 'https://instagram.com/thriftkicks19' },
      { label: 'Facebook', href: 'https://facebook.com' },
      { label: 'YouTube', href: 'https://youtube.com' },
      { label: 'TikTok', href: 'https://tiktok.com' },
    ],
  },
};

export const FAQS = [
  {
    q: 'Are all sneakers at Thrift Kicks authentic?',
    a: 'Yes. Every pair undergoes a multi-point physical authenticity check covering stitching density, midsole mold, insole stamps, size tags, and serial numbers before being photographed and listed.',
  },
  {
    q: 'How are pre-loved sneakers cleaned before shipping?',
    a: 'Each pair is hand-scrubbed with suede- or leather-safe cleaners, steam-sanitized inside, deodorized with antibacterial treatment, and laced fresh so it arrives ready to wear out of the box.',
  },
  {
    q: 'How do condition scores work?',
    a: 'We grade pairs conservatively out of 10. 9.5/10 means virtually unworn; 9/10 indicates light wear with crisp midsoles and clean uppers; 8.5/10 reflects gentle everyday wear with plenty of tread left.',
  },
  {
    q: 'Do you offer Cash on Delivery across Pakistan?',
    a: 'Yes. Cash on Delivery (COD) is available nationwide including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, and Peshawar. Orders over Rs.10,000 ship free.',
  },
  {
    q: 'Can I exchange a pair if the size does not fit?',
    a: 'Because thrifted pairs are often one-of-one stock, we offer a 7-day size exchange for another available pair or store credit, provided the shoes remain unworn outdoors.',
  },
  {
    q: 'How quickly will my order arrive?',
    a: 'Orders placed before 4 PM dispatch the next working day. Lahore orders arrive in 1–2 days; other major Pakistani cities receive delivery within 3–5 business days.',
  },
];
