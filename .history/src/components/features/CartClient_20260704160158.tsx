"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function CartClient({ itemId, quantity: initialQuantity }: { itemId: string; quantity: number }) {
  const [quantity, setQuantity] = useState(initialQuantity);
  const [loading, setLoading] = useState(false);

  const updateQuantity = async (newQuantity: number) => {
    if (newQuantity < 1) return;
    setLoading(true);
    setQuantity(newQuantity);
    try {
      await fetch("/api/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, quantity: newQuantity }),
      });
    } catch {
      setQuantity(initialQuantity);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex items-center border border-white/10 rounded-lg ${loading ? "opacity-50" : ""}`}>
      <button
        onClick={() => updateQuantity(quantity - 1)}
        className="p-1.5 hover:bg-white/5 transition-colors rounded-l-lg"
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="px-3 text-sm font-medium min-w-[32px] text-center">{quantity}</span>
      <button
        onClick={() => updateQuantity(quantity + 1)}
        className="p-1.5 hover:bg-white/5 transition-colors rounded-r-lg"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}
