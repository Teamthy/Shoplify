"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 999,
  disabled,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const s = size === "sm"
    ? { btn: "h-7 w-7", text: "h-7 w-8 text-sm", icon: "h-3 w-3" }
    : { btn: "h-9 w-9", text: "h-9 w-10 text-sm", icon: "h-4 w-4" };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-border bg-background",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <button
        type="button"
        onClick={() => value > min && onChange(value - 1)}
        disabled={disabled || value <= min}
        className={cn(
          "flex items-center justify-center rounded-l-[7px] text-muted-foreground",
          "transition-colors hover:bg-accent hover:text-foreground",
          "disabled:pointer-events-none disabled:opacity-40",
          s.btn
        )}
        aria-label="Decrease quantity"
      >
        <Minus className={s.icon} />
      </button>
      <span
        className={cn(
          "flex items-center justify-center border-x border-border",
          "font-medium tabular-nums text-foreground",
          s.text
        )}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => value < max && onChange(value + 1)}
        disabled={disabled || value >= max}
        className={cn(
          "flex items-center justify-center rounded-r-[7px] text-muted-foreground",
          "transition-colors hover:bg-accent hover:text-foreground",
          "disabled:pointer-events-none disabled:opacity-40",
          s.btn
        )}
        aria-label="Increase quantity"
      >
        <Plus className={s.icon} />
      </button>
    </div>
  );
}
