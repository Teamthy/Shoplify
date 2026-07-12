"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  itemId: string;
  quantity: number;
}

export default function CartClient({ itemId, quantity }: Props) {
  const [qty, setQty] = useState(quantity);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function updateQty(newQty: number) {
    setLoading(true);
    setQty(newQty);
    await fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity: newQty }),
    });
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => updateQty(Math.max(0, qty - 1))}
        disabled={loading}
        className="w-8 h-8 rounded-lg bg-surface-700 hover:bg-surface-600 flex items-center justify-center transition-colors disabled:opacity-50"
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="w-8 text-center text-sm font-medium">{qty}</span>
      <button
        onClick={() => updateQty(qty + 1)}
        disabled={loading}
        className="w-8 h-8 rounded-lg bg-surface-700 hover:bg-surface-600 flex items-center justify-center transition-colors disabled:opacity-50"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}