import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PRODUCTS, STORE_INFO, type Product } from '../config/storeConfig';

export interface CartItem {
  productId: string;
  size: number;
  quantity: number;
}

export interface HydratedCartItem extends CartItem {
  product: Product;
}

export interface SavedOrder {
  orderNumber: string;
  date: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: Array<{ name: string; size: number; quantity: number; price: number }>;
  total: number;
  paymentMethod: string;
}

interface CartContextValue {
  items: HydratedCartItem[];
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  isCartOpen: boolean;
  isMenuOpen: boolean;
  isSearchOpen: boolean;
  toastMessage: string | null;
  orders: SavedOrder[];
  openCart: () => void;
  closeCart: () => void;
  openMenu: () => void;
  closeMenu: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (productId: string, size: number, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, size: number, quantity: number) => void;
  removeItem: (productId: string, size: number) => void;
  clearCart: () => void;
  recordOrder: (order: Omit<SavedOrder, 'orderNumber' | 'date'>) => SavedOrder;
  showToast: (message: string) => void;
}

const CART_STORAGE_KEY = 'thrift_kicks_cart_v1';
const ORDERS_STORAGE_KEY = 'thrift_kicks_orders_v1';

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry?.productId === 'string' &&
        typeof entry?.size === 'number' &&
        typeof entry?.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

function readStoredOrders(): SavedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [rawItems, setRawItems] = useState<CartItem[]>(() => readStoredCart());
  const [orders, setOrders] = useState<SavedOrder[]>(() => readStoredOrders());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [rawItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  // Lock background scrolling whenever an overlay/drawer is open
  useEffect(() => {
    if (isCartOpen || isMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isMenuOpen, isSearchOpen]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const items = useMemo<HydratedCartItem[]>(() => {
    return rawItems
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        return { ...entry, product };
      })
      .filter((entry): entry is HydratedCartItem => entry !== null);
  }, [rawItems]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const shippingFee =
    subtotal === 0 || subtotal >= STORE_INFO.freeShippingThreshold
      ? 0
      : STORE_INFO.standardShippingFee;

  const total = subtotal + shippingFee;

  const addToCart = (productId: string, size: number, openDrawer = true) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    setRawItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.productId === productId && entry.size === size
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { productId, size, quantity: 1 }];
    });

    showToast(`Added ${product.name} (UK ${size}) to bag`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (productId: string, size: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    setRawItems((prev) =>
      prev.map((entry) =>
        entry.productId === productId && entry.size === size
          ? { ...entry, quantity }
          : entry
      )
    );
  };

  const removeItem = (productId: string, size: number) => {
    setRawItems((prev) =>
      prev.filter((entry) => !(entry.productId === productId && entry.size === size))
    );
  };

  const clearCart = () => setRawItems([]);

  const recordOrder = (order: Omit<SavedOrder, 'orderNumber' | 'date'>): SavedOrder => {
    const created: SavedOrder = {
      ...order,
      orderNumber: `TK-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setOrders((prev) => [created, ...prev]);
    return created;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        shippingFee,
        total,
        isCartOpen,
        isMenuOpen,
        isSearchOpen,
        toastMessage,
        orders,
        openCart: () => {
          setIsMenuOpen(false);
          setIsSearchOpen(false);
          setIsCartOpen(true);
        },
        closeCart: () => setIsCartOpen(false),
        openMenu: () => {
          setIsCartOpen(false);
          setIsSearchOpen(false);
          setIsMenuOpen(true);
        },
        closeMenu: () => setIsMenuOpen(false),
        openSearch: () => {
          setIsCartOpen(false);
          setIsMenuOpen(false);
          setIsSearchOpen(true);
        },
        closeSearch: () => setIsSearchOpen(false),
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        recordOrder,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
