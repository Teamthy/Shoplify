import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  showCount?: boolean;
  count?: number;
  className?: string;
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const starSizes = { sm: "h-3 w-3", md: "h-4 w-4", lg: "h-5 w-5" };

export function RatingStars({
  rating,
  maxRating = 5,
  size = "sm",
  showValue,
  showCount,
  count,
  className,
  interactive,
  onChange,
}: RatingStarsProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxRating }).map((_, i) => (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(i + 1)}
            className={cn(
              "transition-transform",
              interactive ? "cursor-pointer hover:scale-110" : "cursor-default"
            )}
            aria-label={interactive ? `Rate ${i + 1} stars` : undefined}
          >
            <Star
              className={cn(
                starSizes[size],
                i < Math.floor(rating)
                  ? "fill-amber-400 text-amber-400"
                  : i < rating
                  ? "fill-amber-200 text-amber-300"
                  : "fill-muted text-muted-foreground/20"
              )}
            />
          </button>
        ))}
      </div>
      {(showValue || showCount) && (
        <div className="flex items-center gap-1 text-muted-foreground">
          {showValue && (
            <span className={cn("font-semibold text-foreground tabular-nums", size === "lg" ? "text-base" : "text-sm")}>
              {rating.toFixed(1)}
            </span>
          )}
          {showCount && count !== undefined && (
            <span className={cn(size === "sm" ? "text-xs" : "text-sm")}>
              ({count.toLocaleString()})
            </span>
          )}
        </div>
      )}
    </div>
  );
}
