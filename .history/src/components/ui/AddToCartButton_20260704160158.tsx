"use client";

import { useState } from "react";
import { ShoppingCart, Check, Minus, Plus } from "lucide-react";

export default function AddToCartButton({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      if (res.ok) {
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  };

  if (added) {
    return (
      <button className="btn-primary flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-600">
        <Check className="w-5 h-5" />
        Added to Cart
      </button>
    );
  }

  return (
    <div className="flex gap-2 flex-1">
      <div className="flex items-center border border-white/10 rounded-xl">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="p-3 hover:bg-white/5 transition-colors rounded-l-xl"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="px-3 text-sm font-medium min-w-[40px] text-center">{quantity}</span>
        <button
          onClick={() => setQuantity(Math.min(99, quantity + 1))}
          className="p-3 hover:bg-white/5 transition-colors rounded-r-xl"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <button
        onClick={handleAddToCart}
        disabled={loading}
        className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </>
        )}
      </button>
    </div>
  );
}
