import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { BRAND } from '../data/brand';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'kd_store_cart_v1';
const WISHLIST_STORAGE_KEY = 'kd_store_wishlist_v1';
const INQUIRIES_STORAGE_KEY = 'kd_store_inquiries_v1';

function readJsonStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readJsonStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() => readJsonStorage(WISHLIST_STORAGE_KEY, []));
  const [inquiries, setInquiries] = useState(() => readJsonStorage(INQUIRIES_STORAGE_KEY, []));
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [inquiries]);

  const cartItemsDetailed = useMemo(() => {
    return cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...entry,
          product,
          lineTotal: product.priceInr * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cart]);

  const cartCount = useMemo(
    () => cartItemsDetailed.reduce((sum, item) => sum + item.quantity, 0),
    [cartItemsDetailed]
  );

  const cartSubtotal = useMemo(
    () => cartItemsDetailed.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItemsDetailed]
  );

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= BRAND.shipping.freeThresholdInr ? 0 : BRAND.shipping.standardFeeInr;
  }, [cartSubtotal]);

  const cartTotal = cartSubtotal + shippingFee;

  const addToCart = (productId, quantity = 1, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.min(20, i.quantity + quantity) }
            : i
        );
      }
      return [...prev, { productId, quantity: Math.min(20, Math.max(1, quantity)) }];
    });
    if (openDrawer) setBagOpen(true);
  };

  const updateQuantity = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, quantity: Math.min(20, nextQty) } : i
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const saveOrderInquiry = (customerDetails) => {
    const referenceId = `KD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record = {
      referenceId,
      createdAt: new Date().toISOString(),
      status: 'Inquiry Recorded — Payment Pending Gateway Activation',
      customer: customerDetails,
      items: cartItemsDetailed.map((item) => ({
        productId: item.product.id,
        slug: item.product.slug,
        name: item.product.name,
        priceInr: item.product.priceInr,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
        image: item.product.images[0],
      })),
      subtotal: cartSubtotal,
      shippingFee,
      total: cartTotal,
    };
    setInquiries((prev) => [record, ...prev]);
    clearCart();
    return record;
  };

  const value = {
    cart: cartItemsDetailed,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    inquiries,
    saveOrderInquiry,
    bagOpen,
    setBagOpen,
    searchOpen,
    setSearchOpen,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
