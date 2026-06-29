// components/CartBar.tsx
"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";

export type CartItem = {
  id: string;
  title: string;
  price: string;
  image?: string;
  veg?: boolean;
  quantity: number;
};

type Props = {
  cart: Record<string, CartItem>;
  onViewCart: () => void;
};

function parsePriceNum(price: string): number {
  return parseFloat(price.replace(/[^\d.]/g, "")) || 0;
}

export default function CartBar({ cart, onViewCart }: Props) {
  const items = Object.values(cart);
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce(
    (s, i) => s + parsePriceNum(i.price) * i.quantity,
    0
  );

  if (totalQty === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center pointer-events-none pb-4 px-4">
      <button
        onClick={onViewCart}
        className="
          pointer-events-auto
          w-full max-w-md
          flex items-center justify-between
          bg-green-600 hover:bg-green-700 active:scale-[0.98]
          text-white rounded-2xl
          px-5 py-3.5 shadow-2xl
          transition-all duration-200
        "
        aria-label="View cart"
      >
        {/* Left: item count badge */}
        <span className="flex items-center gap-2.5">
          <span className="flex items-center justify-center h-7 w-7 rounded-lg bg-green-500 text-xs font-bold">
            {totalQty}
          </span>
          <span className="text-sm font-semibold">
            {totalQty === 1 ? "1 item" : `${totalQty} items`}
          </span>
        </span>

        {/* Center: label */}
        <span className="flex items-center gap-1.5 text-sm font-bold tracking-wide">
          <ShoppingBag className="h-4 w-4" />
          View Cart
        </span>

        {/* Right: total price */}
        <span className="text-sm font-semibold">₹{totalPrice.toFixed(0)}</span>
      </button>
    </div>
  );
}
