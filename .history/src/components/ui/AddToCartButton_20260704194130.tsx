"use client";

import { useState } from "react";
import { ShoppingCart, Check, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  productId: string;
  className?: string;
  label?: string;
  variant?: "primary" | "secondary";
}

export default function AddToCartButton({
  productId,
  className = "",
  label = "Add to Cart",
  variant = "primary",
}: Props) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const router = useRouter();

  async function handleClick() {
    setState("loading");
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      setState("done");
      router.refresh();
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("idle");
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading" || state === "done"}
      className={`${variant === "primary" ? "btn-primary" : "btn-secondary"} ${className}`}
    >
      {state === "loading" ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Adding...
        </>
      ) : state === "done" ? (
        <>
          <Check className="w-4 h-4" />
          Added!
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" />
          {label}
        </>
      )}
    </button>
  );
}