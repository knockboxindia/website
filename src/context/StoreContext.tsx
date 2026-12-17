'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORE_CONFIG } from '@/config/store';
import { trackMetaEvent } from '@/lib/analytics';
import { captureAttributionParams } from '@/lib/clientTelemetry';
import { formatPrice, getDefaultCurrencyForRegion } from '@/lib/currency';
import { CartItem, CurrencyCode, RegionCode } from '@/lib/types';

interface StoreContextValue {
  region: RegionCode;
  setRegion: (region: RegionCode) => void;
  countryName: string;
  countryFlag: string;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  format: (amountInr: number) => string;
  cart: CartItem[];
  cartCount: number;
  subtotalInr: number;
  shippingInr: number;
  freeShippingThresholdInr: number;
  freeShippingRemainingInr: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: CartItem, openDrawer?: boolean) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  recentlyViewed: string[];
  markViewed: (slug: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'winkbox_cart_v1';
const REGION_KEY = 'winkbox_region_v1';
const RECENT_KEY = 'winkbox_recent_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegionState] = useState<RegionCode>('IN');
  const [countryName, setCountryName] = useState<string>('India');
  const [countryFlag, setCountryFlag] = useState<string>('🇮🇳');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    captureAttributionParams();
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedRecent = localStorage.getItem(RECENT_KEY);
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
    } catch {
      // Ignore storage errors in restricted environments
    } finally {
      setHydrated(true);
    }

    // Auto-detect country, flag, and region from visitor IP (edge headers) with timezone fallback
    fetch('/api/geo')
      .then((res) => res.json())
      .then((data) => {
        let detected: RegionCode = 'IN';
        if (data?.region === 'IN' || data?.region === 'GLOBAL') {
          detected = data.region;
          if (data.countryName) setCountryName(data.countryName);
          if (data.countryFlag) setCountryFlag(data.countryFlag);
        } else {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
          if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') {
            detected = 'IN';
            setCountryName('India');
            setCountryFlag('🇮🇳');
          } else {
            detected = 'GLOBAL';
            setCountryName('International');
            setCountryFlag('🌍');
          }
        }
        setRegionState(detected);
        setCurrency(getDefaultCurrencyForRegion(detected));
      })
      .catch(() => {
        // Default safely to India
      });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  const setRegion = (nextRegion: RegionCode) => {
    setRegionState(nextRegion);
    setCurrency(getDefaultCurrencyForRegion(nextRegion));
    try {
      localStorage.setItem(REGION_KEY, nextRegion);
    } catch {
      // Ignore
    }
  };

  const addItem = (item: CartItem, openDrawer = true) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === item.productId && i.variantId === item.variantId
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + item.quantity,
        };
        return updated;
      }
      return [...prev, item];
    });

    trackMetaEvent('AddToCart', {
      content_ids: [item.productId],
      content_name: item.title,
      content_type: 'product',
      currency: 'INR',
      value: item.priceInr * item.quantity,
      num_items: item.quantity,
    });

    if (openDrawer) setCartOpen(true);
  };

  const removeItem = (productId: string, variantId?: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
    );
  };

  const updateQuantity = (productId: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      removeItem(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variantId === variantId
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => setCart([]);

  const markViewed = (slug: string) => {
    setRecentlyViewed((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 6);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalInr = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [cart]
  );

  const freeShippingThresholdInr = STORE_CONFIG.freeShippingThresholdInr[region];
  const freeShippingRemainingInr = Math.max(0, freeShippingThresholdInr - subtotalInr);
  const shippingInr =
    subtotalInr === 0 || subtotalInr >= freeShippingThresholdInr
      ? 0
      : STORE_CONFIG.standardShippingInr[region];

  const format = (amountInr: number) => formatPrice(amountInr, currency);

  return (
    <StoreContext.Provider
      value={{
        region,
        setRegion,
        countryName,
        countryFlag,
        currency,
        setCurrency,
        format,
        cart,
        cartCount,
        subtotalInr,
        shippingInr,
        freeShippingThresholdInr,
        freeShippingRemainingInr,
        isCartOpen,
        setCartOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        recentlyViewed,
        markViewed,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
