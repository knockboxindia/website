'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';

export function CartDrawer() {
  const {
    region,
    cart,
    subtotalInr,
    shippingInr,
    freeShippingThresholdInr,
    freeShippingRemainingInr,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    addItem,
    format,
  } = useStore();

  if (!isCartOpen) return null;

  const progressPercent = Math.min(
    100,
    Math.round((subtotalInr / freeShippingThresholdInr) * 100)
  );

  // Suggest the other featured product if not currently in cart
  const upsellProduct = PRODUCTS.find(
    (p) => !cart.some((c) => c.productId === p.id)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
        onClick={() => setCartOpen(false)}
      />
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1C3454]" />
            <h2 className="text-base font-bold text-slate-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700 mb-1.5">
            <Truck className="w-4 h-4 text-[#3F769A] shrink-0" />
            {freeShippingRemainingInr === 0 ? (
              <span className="text-emerald-700 font-semibold">
                You unlocked FREE {region === 'IN' ? 'India' : 'Global'} Shipping!
              </span>
            ) : (
              <span>
                Add <strong>{format(freeShippingRemainingInr)}</strong> more for FREE{' '}
                {region === 'IN' ? 'India' : 'Global'} shipping
              </span>
            )}
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#3F769A] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-14">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-700 mb-1">
                Your winkbox cart is empty
              </p>
              <p className="text-xs text-slate-500 mb-5">
                Explore practical everyday finds with fast dispatch.
              </p>
              <Link
                href="/collections/all"
                onClick={() => setCartOpen(false)}
                className="inline-block px-5 py-2.5 bg-[#1C3454] text-white text-sm font-semibold rounded-lg hover:bg-[#152842]"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId ?? 'default'}`}
                className="flex gap-3.5 pb-4 border-b border-slate-100"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-lg object-cover border border-slate-200 bg-slate-50 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="text-sm font-semibold text-slate-900 hover:text-[#1C3454] line-clamp-2"
                  >
                    {item.title}
                  </Link>
                  {item.variantLabel && (
                    <p className="text-xs text-slate-500 mt-0.5">{item.variantLabel}</p>
                  )}
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center border border-slate-200 rounded-md">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1, item.variantId)
                        }
                        className="p-1.5 text-slate-600 hover:bg-slate-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1, item.variantId)
                        }
                        className="p-1.5 text-slate-600 hover:bg-slate-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-bold text-slate-900">
                        {format(item.priceInr * item.quantity)}
                      </span>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Cart Upsell */}
          {upsellProduct && cart.length > 0 && (
            <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Frequently Added Together
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={upsellProduct.images[0].url}
                  alt={upsellProduct.title}
                  className="w-12 h-12 rounded-lg border border-slate-200 bg-white shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {upsellProduct.title}
                  </p>
                  <p className="text-xs font-bold text-[#1C3454]">
                    {format(upsellProduct.priceInr)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addItem(
                      {
                        productId: upsellProduct.id,
                        slug: upsellProduct.slug,
                        title: upsellProduct.title,
                        variantId: upsellProduct.variants?.[0]?.id,
                        variantLabel: upsellProduct.variants?.[0]?.label,
                        priceInr: upsellProduct.priceInr,
                        compareAtPriceInr: upsellProduct.compareAtPriceInr,
                        image: upsellProduct.images[0].url,
                        quantity: 1,
                      },
                      false
                    )
                  }
                  className="px-3 py-1.5 bg-[#3F769A] text-white text-xs font-semibold rounded-lg hover:bg-[#326080] shrink-0"
                >
                  + Add
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-bold text-slate-900">{format(subtotalInr)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Estimated Delivery ({region === 'IN' ? 'India' : 'Global'})</span>
              <span>{region === 'IN' ? '3–6 business days' : '10–20 business days'}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Shipping</span>
              <span>{shippingInr === 0 ? 'FREE' : format(shippingInr)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="w-full py-3.5 px-4 bg-[#1C3454] text-white text-sm font-bold rounded-xl hover:bg-[#152842] transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Proceed to Checkout · {format(subtotalInr + shippingInr)}
            </Link>
            <p className="text-[11px] text-center text-slate-500">
              {region === 'IN'
                ? 'UPI, Cards, Netbanking & Cash on Delivery supported'
                : 'Secure international card & wallet checkout'}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
