"use client";

import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "./toast-provider";
import { WebSocketProvider } from "./websocket-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <WebSocketProvider>
          {children}
          <ToastProvider />
        </WebSocketProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
