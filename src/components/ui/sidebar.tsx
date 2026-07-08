"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Sidebar Context ──────────────────────────────────────────────
interface SidebarContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  isMobile: boolean;
}

const SidebarContext = React.createContext<SidebarContextValue>({
  open: true,
  setOpen: () => {},
  isMobile: false,
});

export function useSidebar() {
  return React.useContext(SidebarContext);
}

// ─── Sidebar Provider ─────────────────────────────────────────────
export function SidebarProvider({
  children,
  defaultOpen = true,
  className,
  style,
}: {
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mql.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return (
    <SidebarContext.Provider value={{ open, setOpen, isMobile }}>
      <div
        className={cn("flex min-h-screen w-full", className)}
        style={style}
        data-sidebar-open={open}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

// ─── Sidebar Root ─────────────────────────────────────────────────
export function Sidebar({
  children,
  className,
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  const { open } = useSidebar();

  return (
    <div
      className={cn(
        "group flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        "transition-all duration-300",
        open ? "w-60" : "w-0 overflow-hidden",
        variant === "floating" && "m-2 rounded-xl border shadow-sm",
        variant === "inset" && "border-r-0",
        className
      )}
      data-state={open ? "expanded" : "collapsed"}
      {...props}
    >
      {children}
    </div>
  );
}

// ─── Sidebar Trigger ──────────────────────────────────────────────
export function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useSidebar();

  return (
    <button
      type="button"
      onClick={(e) => {
        setOpen(!open);
        onClick?.(e);
      }}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-md",
        "text-sidebar-foreground transition-colors hover:bg-sidebar-accent",
        className
      )}
      aria-label={open ? "Close sidebar" : "Open sidebar"}
      {...props}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 3v18" />
      </svg>
    </button>
  );
}

// ─── Sidebar Rail ─────────────────────────────────────────────────
export function SidebarRail({ className, ...props }: React.HTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useSidebar();
  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      tabIndex={-1}
      onClick={() => setOpen(!open)}
      className={cn(
        "absolute inset-y-0 right-0 z-20 hidden w-4 -translate-x-1/2",
        "cursor-col-resize transition-opacity hover:opacity-100",
        "group-hover:flex items-center justify-center",
        className
      )}
      {...props}
    >
      <div className="h-8 w-px rounded-full bg-sidebar-border" />
    </button>
  );
}

// ─── Sidebar Inset ────────────────────────────────────────────────
export function SidebarInset({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-1 flex-col overflow-hidden", className)}
      {...props}
    />
  );
}

// ─── Sidebar Header ───────────────────────────────────────────────
export function SidebarHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-2 p-4", className)}
      {...props}
    />
  );
}

// ─── Sidebar Footer ───────────────────────────────────────────────
export function SidebarFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-2 p-4 mt-auto border-t border-sidebar-border", className)}
      {...props}
    />
  );
}

// ─── Sidebar Separator ────────────────────────────────────────────
export function SidebarSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLHRElement>) {
  return (
    <hr
      className={cn("my-1 border-sidebar-border", className)}
      {...props}
    />
  );
}

// ─── Sidebar Content ──────────────────────────────────────────────
export function SidebarContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-1 flex-col gap-1 overflow-y-auto p-2", className)}
      {...props}
    />
  );
}

// ─── Sidebar Group ────────────────────────────────────────────────
export function SidebarGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-0.5", className)}
      {...props}
    />
  );
}

export function SidebarGroupLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mb-1 px-3 text-[11px] font-semibold uppercase tracking-widest text-sidebar-foreground/40",
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroupAction({
  className,
  ...props
}: React.HTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  return (
    <button
      className={cn(
        "ml-auto flex h-6 w-6 items-center justify-center rounded-md",
        "text-sidebar-foreground/60 hover:text-sidebar-foreground",
        "hover:bg-sidebar-accent transition-colors",
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroupContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-0.5", className)} {...props} />;
}

// ─── Sidebar Menu ─────────────────────────────────────────────────
export function SidebarMenu({
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul
      className={cn("flex flex-col gap-0.5", className)}
      {...props}
    />
  );
}

export function SidebarMenuItem({
  className,
  ...props
}: React.HTMLAttributes<HTMLLIElement>) {
  return <li className={cn("relative", className)} {...props} />;
}

// ─── Sidebar Menu Button ──────────────────────────────────────────
interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  asChild?: boolean;
  size?: "sm" | "default" | "lg";
  tooltip?: string;
}

export function SidebarMenuButton({
  isActive,
  asChild,
  size = "default",
  tooltip,
  className,
  children,
  ...props
}: SidebarMenuButtonProps) {
  const Comp = asChild ? React.Fragment : "button";

  const sizeClasses = {
    sm: "h-7 text-xs",
    default: "h-9 text-sm",
    lg: "h-10 text-sm",
  };

  if (asChild) {
    return (
      <div
        className={cn(
          "flex w-full items-center gap-2 rounded-lg px-3 font-medium",
          "text-sidebar-foreground/70 transition-colors",
          "hover:bg-sidebar-accent hover:text-sidebar-foreground",
          "[&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0",
          isActive && "bg-sidebar-accent text-sidebar-foreground font-semibold",
          sizeClasses[size],
          className
        )}
        data-active={isActive}
      >
        {children}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-3 font-medium",
        "text-sidebar-foreground/70 transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-foreground",
        "[&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0",
        isActive && "bg-sidebar-accent text-sidebar-foreground font-semibold",
        sizeClasses[size],
        className
      )}
      data-active={isActive}
      title={tooltip}
      {...props}
    >
      {children}
    </button>
  );
}

// ─── Sidebar Menu Action ──────────────────────────────────────────
export function SidebarMenuAction({
  className,
  showOnHover,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { showOnHover?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "absolute right-2 top-1/2 -translate-y-1/2",
        "flex h-5 w-5 items-center justify-center rounded-md",
        "text-sidebar-foreground/60 hover:text-sidebar-foreground",
        "hover:bg-sidebar-accent transition-all",
        showOnHover && "opacity-0 group-hover/item:opacity-100",
        className
      )}
      {...props}
    />
  );
}

// ─── Sidebar Menu Badge ───────────────────────────────────────────
export function SidebarMenuBadge({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "ml-auto flex h-5 min-w-5 items-center justify-center rounded-full",
        "bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground",
        className
      )}
      {...props}
    />
  );
}

// ─── Sidebar Menu Skeleton ────────────────────────────────────────
export function SidebarMenuSkeleton({
  className,
  showIcon = true,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { showIcon?: boolean }) {
  return (
    <div
      className={cn("flex h-9 items-center gap-2 px-3", className)}
      {...props}
    >
      {showIcon && (
        <div className="h-4 w-4 animate-pulse rounded bg-sidebar-accent" />
      )}
      <div className="h-3 flex-1 animate-pulse rounded bg-sidebar-accent" />
    </div>
  );
}

// ─── Sidebar Menu Sub ─────────────────────────────────────────────
export function SidebarMenuSub({
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul
      className={cn(
        "ml-4 mt-0.5 space-y-0.5 border-l border-sidebar-border pl-3",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuSubItem({
  className,
  ...props
}: React.HTMLAttributes<HTMLLIElement>) {
  return <li className={cn("relative", className)} {...props} />;
}

export function SidebarMenuSubButton({
  isActive,
  asChild,
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
  asChild?: boolean;
}) {
  if (asChild) {
    return (
      <div
        className={cn(
          "flex h-7 w-full items-center gap-2 rounded-md px-2 text-sm",
          "text-sidebar-foreground/60 transition-colors",
          "hover:bg-sidebar-accent hover:text-sidebar-foreground",
          isActive && "bg-sidebar-accent/50 text-sidebar-foreground font-medium",
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={cn(
        "flex h-7 w-full items-center gap-2 rounded-md px-2 text-sm",
        "text-sidebar-foreground/60 transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-foreground",
        isActive && "bg-sidebar-accent/50 text-sidebar-foreground font-medium",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
