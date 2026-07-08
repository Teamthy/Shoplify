"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import { wsClient } from "@/lib/websocket/client";

interface WSContextValue {
  isConnected: boolean;
  client: typeof wsClient;
}

const WSContext = createContext<WSContextValue>({
  isConnected: false,
  client: wsClient,
});

export function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
  const connected = useRef(false);

  useEffect(() => {
    if (!wsUrl || connected.current) return;
    connected.current = true;
    wsClient.connect(wsUrl);
    return () => {
      wsClient.disconnect();
      connected.current = false;
    };
  }, [wsUrl]);

  return (
    <WSContext.Provider value={{ isConnected: wsClient.isConnected, client: wsClient }}>
      {children}
    </WSContext.Provider>
  );
}

export function useWebSocketContext() {
  return useContext(WSContext);
}
