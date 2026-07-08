"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  endsAt: string | Date;
  onEnd?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  showLabels?: boolean;
}

function getTimeLeft(end: Date) {
  const diff = end.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    h: Math.floor(diff / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export function CountdownTimer({ endsAt, onEnd, className, size = "md", showLabels = false }: CountdownTimerProps) {
  const endDate = typeof endsAt === "string" ? new Date(endsAt) : endsAt;
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(endDate));

  useEffect(() => {
    const id = setInterval(() => {
      const t = getTimeLeft(endDate);
      setTimeLeft(t);
      if (!t) { clearInterval(id); onEnd?.(); }
    }, 1000);
    return () => clearInterval(id);
  }, [endDate, onEnd]);

  if (!timeLeft) {
    return <span className={cn("text-muted-foreground text-sm", className)}>Ended</span>;
  }

  const pad = (n: number) => String(n).padStart(2, "0");
  const s = {
    sm: { block: "min-w-[28px] rounded px-1 py-0.5", num: "text-sm font-bold tabular-nums", label: "text-[9px] uppercase tracking-wider" },
    md: { block: "min-w-[36px] rounded-md px-1.5 py-1", num: "text-base font-bold tabular-nums", label: "text-[10px] uppercase tracking-wider" },
    lg: { block: "min-w-[48px] rounded-lg px-2 py-1.5", num: "text-2xl font-bold tabular-nums", label: "text-xs uppercase tracking-wider" },
  }[size];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[{ v: pad(timeLeft.h), l: "HRS" }, { v: pad(timeLeft.m), l: "MIN" }, { v: pad(timeLeft.s), l: "SEC" }].map((unit, i) => (
        <div key={unit.l} className="flex items-center gap-1">
          {i > 0 && <span className="font-bold text-muted-foreground">:</span>}
          <div className={cn("flex flex-col items-center bg-muted", s.block)}>
            <span className={cn("text-foreground leading-none", s.num)}>{unit.v}</span>
            {showLabels && <span className={cn("text-muted-foreground leading-none mt-0.5", s.label)}>{unit.l}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
