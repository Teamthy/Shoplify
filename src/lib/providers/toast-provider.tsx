"use client";

import { Toaster } from "sonner";
import { useTheme } from "next-themes";

export function ToastProvider() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      theme={resolvedTheme as "light" | "dark" | undefined}
      position="bottom-right"
      richColors
      closeButton
      expand={false}
      toastOptions={{
        classNames: {
          toast: "rounded-xl border border-border bg-card text-card-foreground shadow-lg text-sm font-sans",
          title: "font-semibold",
          description: "text-muted-foreground text-xs",
          closeButton: "rounded-lg border-border",
        },
      }}
    />
  );
}
