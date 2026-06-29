// components/CartDrawer.tsx
"use client";

import React from "react";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import type { CartItem } from "./CartBar";

type Props = {
  open: boolean;
  cart: Record<string, CartItem>;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
};

function parsePriceNum(price: string): number {
  return parseFloat(price.replace(/[^\d.]/g, "")) || 0;
}

function VegIcon({ veg }: { veg?: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" className="shrink-0">
      <rect x="2" y="2" width="20" height="20" rx="3" fill={veg ? "#2bb24c" : "#e23b3b"} />
      {veg ? (
        <circle cx="12" cy="12" r="4" fill="white" />
      ) : (
        <path d="M7 7 L17 17 M17 7 L7 17" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function CartDrawer({ open, cart, onClose, onUpdateQty, onRemove }: Props) {
  const items = Object.values(cart).filter((i) => i.quantity > 0);
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + parsePriceNum(i.price) * i.quantity, 0);

  // Prevent body scroll when drawer is open
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 z-50 h-full w-full max-w-sm
          bg-white shadow-2xl flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-green-600" />
            <h2 className="text-base font-bold text-gray-900">Your Cart</h2>
            {totalQty > 0 && (
              <span className="text-xs font-semibold text-white bg-green-600 px-2 py-0.5 rounded-full">
                {totalQty}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto py-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-gray-400 px-6 text-center">
              <ShoppingBag className="h-16 w-16 opacity-20" />
              <p className="text-base font-medium">Your cart is empty</p>
              <p className="text-sm">Add items from the menu to get started</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {items.map((item) => {
                const itemTotal = parsePriceNum(item.price) * item.quantity;
                return (
                  <li key={item.id} className="flex items-start gap-3 px-5 py-4">
                    {/* Image */}
                    {item.image && (
                      <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <VegIcon veg={item.veg} />
                        <p className="text-sm font-semibold text-gray-900 truncate">{item.title}</p>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{item.price} × {item.quantity} = ₹{itemTotal.toFixed(0)}</p>

                      {/* Stepper */}
                      <div className="flex items-center gap-0">
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="h-7 w-7 flex items-center justify-center rounded-l-md bg-green-50 border border-green-200 text-green-700 font-bold text-base hover:bg-green-100 transition active:scale-95"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="h-7 w-8 flex items-center justify-center border-y border-green-200 text-sm font-bold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, +1)}
                          className="h-7 w-7 flex items-center justify-center rounded-r-md bg-green-50 border border-green-200 text-green-700 font-bold text-base hover:bg-green-100 transition active:scale-95"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => onRemove(item.id)}
                      className="h-7 w-7 flex items-center justify-center rounded-full text-gray-300 hover:text-red-400 hover:bg-red-50 transition shrink-0 mt-0.5"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer — bill summary + place order */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 bg-gray-50 space-y-3">
            {/* Bill breakdown */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalQty} item{totalQty !== 1 ? "s" : ""})</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery fee</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxes & charges</span>
                <span>₹{Math.round(subtotal * 0.05)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 pt-1.5 border-t border-gray-200 text-base">
                <span>Total</span>
                <span>₹{(subtotal + Math.round(subtotal * 0.05)).toFixed(0)}</span>
              </div>
            </div>

            {/* Place Order button */}
            <button className="w-full bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl text-sm tracking-wide transition-all duration-150 shadow-lg shadow-orange-200">
              Place Order →
            </button>

            <p className="text-center text-xs text-gray-400">
              Review your order before placing
            </p>
          </div>
        )}
      </div>
    </>
  );
}
