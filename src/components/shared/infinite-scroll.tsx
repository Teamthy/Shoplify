"use client";

import { useEffect, useRef } from "react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface InfiniteScrollProps {
  children: React.ReactNode;
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  className?: string;
  threshold?: number;
  loadingText?: string;
  endText?: string;
}

export function InfiniteScroll({
  children,
  onLoadMore,
  hasMore,
  isLoading,
  className,
  threshold = 200,
  loadingText = "Loading more...",
  endText = "You have reached the end",
}: InfiniteScrollProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && hasMore && !isLoading) onLoadMore(); },
      { rootMargin: `${threshold}px` }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore, threshold]);

  return (
    <div className={className}>
      {children}
      <div ref={sentinelRef} className="h-px" />
      {isLoading && (
        <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
          <Spinner size="sm" />
          <span>{loadingText}</span>
        </div>
      )}
      {!hasMore && !isLoading && (
        <p className={cn("py-8 text-center text-sm text-muted-foreground")}>{endText}</p>
      )}
    </div>
  );
}
