import { cn } from "@/lib/utils";

type StatusVariant = "success" | "warning" | "error" | "info" | "purple" | "neutral" | "live";

const statusMap: Record<string, { label: string; variant: StatusVariant }> = {
  active:           { label: "Active",          variant: "success" },
  inactive:         { label: "Inactive",        variant: "neutral" },
  pending:          { label: "Pending",         variant: "warning" },
  suspended:        { label: "Suspended",       variant: "error" },
  banned:           { label: "Banned",          variant: "error" },
  draft:            { label: "Draft",           variant: "neutral" },
  published:        { label: "Published",       variant: "success" },
  archived:         { label: "Archived",        variant: "neutral" },
  out_of_stock:     { label: "Out of Stock",    variant: "error" },
  confirmed:        { label: "Confirmed",       variant: "info" },
  packed:           { label: "Packed",          variant: "info" },
  ready_to_ship:    { label: "Ready to Ship",   variant: "info" },
  shipped:          { label: "Shipped",         variant: "purple" },
  delivered:        { label: "Delivered",       variant: "success" },
  cancelled:        { label: "Cancelled",       variant: "error" },
  returned:         { label: "Returned",        variant: "warning" },
  refunded:         { label: "Refunded",        variant: "neutral" },
  paid:             { label: "Paid",            variant: "success" },
  failed:           { label: "Failed",          variant: "error" },
  processing:       { label: "Processing",      variant: "warning" },
  approved:         { label: "Approved",        variant: "success" },
  rejected:         { label: "Rejected",        variant: "error" },
  flagged:          { label: "Flagged",         variant: "warning" },
  live:             { label: "LIVE",            variant: "live" },
  ended:            { label: "Ended",           variant: "neutral" },
  scheduled:        { label: "Scheduled",       variant: "info" },
  new:              { label: "New",             variant: "success" },
  used:             { label: "Used",            variant: "neutral" },
  refurbished:      { label: "Refurbished",     variant: "warning" },
  not_started:      { label: "Not Started",     variant: "neutral" },
  in_transit:       { label: "In Transit",      variant: "purple" },
  not_verified:     { label: "Not Verified",    variant: "neutral" },
  verified:         { label: "Verified",        variant: "success" },
};

const variantClasses: Record<StatusVariant, string> = {
  success: "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400",
  warning: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400",
  error:   "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-400",
  info:    "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400",
  purple:  "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-500/10 dark:text-purple-400",
  neutral: "bg-muted text-muted-foreground ring-border",
  live:    "bg-red-500 text-white ring-red-500/30 font-semibold tracking-wider",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
  showDot?: boolean;
}

const dotColors: Record<StatusVariant, string> = {
  success: "bg-green-500",
  warning: "bg-amber-500",
  error:   "bg-red-500",
  info:    "bg-blue-500",
  purple:  "bg-purple-500",
  neutral: "bg-muted-foreground/50",
  live:    "bg-white animate-pulse",
};

export function StatusBadge({ status, className, showDot = false }: StatusBadgeProps) {
  const config = statusMap[status] ?? {
    label: status.replace(/_/g, " "),
    variant: "neutral" as StatusVariant,
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5",
        "text-xs font-medium ring-1 ring-inset",
        variantClasses[config.variant],
        className
      )}
    >
      {showDot && (
        <span className={cn("h-1.5 w-1.5 rounded-full", dotColors[config.variant])} />
      )}
      {config.label}
    </span>
  );
}
