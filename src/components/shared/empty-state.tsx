import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: { label: string; onClick?: () => void; href?: string };
  secondaryAction?: { label: string; onClick?: () => void; href?: string };
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  secondaryAction,
  className,
  size = "md",
}: EmptyStateProps) {
  const s = {
    sm: { wrap: "py-8 px-6", icon: "h-10 w-10", inner: "h-5 w-5", title: "text-sm font-semibold", desc: "text-xs" },
    md: { wrap: "py-12 px-8", icon: "h-14 w-14", inner: "h-7 w-7", title: "text-base font-semibold", desc: "text-sm" },
    lg: { wrap: "py-16 px-12", icon: "h-16 w-16", inner: "h-8 w-8", title: "text-lg font-semibold", desc: "text-sm" },
  }[size];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 text-center",
        "rounded-xl border border-dashed border-border bg-muted/20",
        s.wrap,
        className
      )}
    >
      {Icon && (
        <div className={cn("flex items-center justify-center rounded-full bg-muted", s.icon)}>
          <Icon className={cn("text-muted-foreground", s.inner)} />
        </div>
      )}
      <div className="max-w-sm space-y-1.5">
        <h3 className={cn("text-foreground", s.title)}>{title}</h3>
        {description && (
          <p className={cn("text-muted-foreground", s.desc)}>{description}</p>
        )}
      </div>
      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {action && (
            <Button size="sm" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="outline" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
