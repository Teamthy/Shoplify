import { cn } from "@/lib/utils";
import { formatPrice, calculateDiscount } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number;
  currency?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  showDiscount?: boolean;
  className?: string;
  layout?: "horizontal" | "vertical";
}

const textSizes = {
  xs: { price: "text-sm font-semibold", original: "text-xs", badge: "text-[10px] px-1 py-px" },
  sm: { price: "text-base font-semibold", original: "text-xs", badge: "text-[10px] px-1 py-px" },
  md: { price: "text-lg font-bold", original: "text-sm", badge: "text-xs px-1.5 py-0.5" },
  lg: { price: "text-2xl font-bold", original: "text-base", badge: "text-xs px-1.5 py-0.5" },
  xl: { price: "text-3xl font-bold", original: "text-lg", badge: "text-sm px-2 py-0.5" },
};

export function PriceDisplay({
  price,
  compareAtPrice,
  currency = "USD",
  size = "md",
  showDiscount = true,
  className,
  layout = "horizontal",
}: PriceDisplayProps) {
  const s = textSizes[size];
  const isOnSale = compareAtPrice !== undefined && compareAtPrice > price;
  const discount = isOnSale ? calculateDiscount(compareAtPrice, price) : 0;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        layout === "vertical" && "flex-col items-start gap-0.5",
        className
      )}
    >
      <span
        className={cn(
          "tabular-nums",
          s.price,
          isOnSale ? "text-red-600 dark:text-red-400" : "text-foreground"
        )}
      >
        {formatPrice(price, currency)}
      </span>
      {isOnSale && (
        <div className={cn("flex items-center gap-1.5", layout === "vertical" && "flex-row")}>
          <span className={cn("tabular-nums text-muted-foreground line-through", s.original)}>
            {formatPrice(compareAtPrice, currency)}
          </span>
          {showDiscount && discount > 0 && (
            <span
              className={cn(
                "rounded font-semibold tabular-nums",
                "bg-red-500/10 text-red-600 dark:text-red-400",
                s.badge
              )}
            >
              -{discount}%
            </span>
          )}
        </div>
      )}
    </div>
  );
}
