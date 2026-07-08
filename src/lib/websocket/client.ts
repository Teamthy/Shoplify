import { WS_EVENTS, WSMessage, WSEventType } from "./events";

type EventCallback<T = unknown> = (data: T) => void;

class WebSocketClient {
    private ws: WebSocket | null = null;
    private url: string = "";
    private listeners: Map<string, Set<EventCallback>> = new Map();
    private reconnectAttempts = 0;
    private maxReconnectAttempts = 5;
    private reconnectDelay = 1000;
    private pingInterval: ReturnType<typeof setInterval> | null = null;
    private isConnecting = false;

    connect(url: string): void {
        if (this.isConnecting || this.ws?.readyState === WebSocket.OPEN) return;

        this.url = url;
        this.isConnecting = true;

        try {
            this.ws = new WebSocket(url);

            this.ws.onopen = () => {
                this.isConnecting = false;
                this.reconnectAttempts = 0;
                this.startPing();
                this.emit(WS_EVENTS.CONNECT, {});
            };

            this.ws.onmessage = (event) => {
                try {
                    const message: WSMessage = JSON.parse(event.data);
                    this.emit(message.event, message.data);
                } catch {
                    console.error("Failed to parse WebSocket message");
                }
            };

            this.ws.onclose = () => {
                this.isConnecting = false;
                this.stopPing();
                this.emit(WS_EVENTS.DISCONNECT, {});
                this.scheduleReconnect();
            };

            this.ws.onerror = (error) => {
                this.isConnecting = false;
                this.emit(WS_EVENTS.ERROR, error);
            };
        } catch {
            this.isConnecting = false;
        }
    }

    disconnect(): void {
        this.reconnectAttempts = this.maxReconnectAttempts;
        this.stopPing();
        this.ws?.close();
        this.ws = null;
    }

    send<T>(event: WSEventType, data: T): void {
        if (this.ws?.readyState !== WebSocket.OPEN) return;

        const message: WSMessage<T> = {
            event,
            data,
            timestamp: new Date().toISOString(),
            id: crypto.randomUUID(),
        };

        this.ws.send(JSON.stringify(message));
    }

    on<T>(event: WSEventType, callback: EventCallback<T>): () => void {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event)!.add(callback as EventCallback);

        return () => {
            this.listeners.get(event)?.delete(callback as EventCallback);
        };
    }

    off(event: WSEventType, callback: EventCallback): void {
        this.listeners.get(event)?.delete(callback);
    }

    private emit(event: string, data: unknown): void {
        this.listeners.get(event)?.forEach((callback) => {
            try {
                callback(data);
            } catch (error) {
                console.error(`Error in WebSocket listener for ${event}:`, error);
            }
        });
    }

    private startPing(): void {
        this.pingInterval = setInterval(() => {
            this.send(WS_EVENTS.PING, { timestamp: Date.now() });
        }, 30000);
    }

    private stopPing(): void {
        if (this.pingInterval) {
            clearInterval(this.pingInterval);
            this.pingInterval = null;
        }
    }

    private scheduleReconnect(): void {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) return;

        this.reconnectAttempts++;
        const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

        setTimeout(() => {
            this.connect(this.url);
        }, Math.min(delay, 30000));
    }

    get isConnected(): boolean {
        return this.ws?.readyState === WebSocket.OPEN;
    }

    get readyState(): number {
        return this.ws?.readyState ?? WebSocket.CLOSED;
    }
}

export const wsClient = new WebSocketClient();