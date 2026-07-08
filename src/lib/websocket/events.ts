// ─── WebSocket Event Types ─────────────────────────────────────────

export const WS_EVENTS = {
    // Connection
    CONNECT: "connect",
    DISCONNECT: "disconnect",
    ERROR: "error",
    PING: "ping",
    PONG: "pong",

    // Livestream
    LIVESTREAM_JOIN: "livestream:join",
    LIVESTREAM_LEAVE: "livestream:leave",
    LIVESTREAM_CHAT: "livestream:chat",
    LIVESTREAM_REACTION: "livestream:reaction",
    LIVESTREAM_GIFT: "livestream:gift",
    LIVESTREAM_PRODUCT_PIN: "livestream:product_pin",
    LIVESTREAM_PRODUCT_UNPIN: "livestream:product_unpin",
    LIVESTREAM_VIEWER_COUNT: "livestream:viewer_count",
    LIVESTREAM_ENDED: "livestream:ended",
    LIVESTREAM_STARTED: "livestream:started",

    // Notifications
    NOTIFICATION_NEW: "notification:new",
    NOTIFICATION_READ: "notification:read",

    // Messages
    MESSAGE_NEW: "message:new",
    MESSAGE_READ: "message:read",
    MESSAGE_TYPING: "message:typing",
    MESSAGE_TYPING_STOP: "message:typing_stop",

    // Orders
    ORDER_STATUS_UPDATE: "order:status_update",

    // Cart
    CART_UPDATED: "cart:updated",

    // Stock
    STOCK_UPDATED: "stock:updated",

    // Flash sale
    FLASH_SALE_STARTED: "flash_sale:started",
    FLASH_SALE_ENDED: "flash_sale:ended",
} as const;

export type WSEventType = (typeof WS_EVENTS)[keyof typeof WS_EVENTS];

export interface WSMessage<T = unknown> {
    event: WSEventType;
    data: T;
    timestamp: string;
    id?: string;
}

export interface WSLivestreamChatPayload {
    livestreamId: string;
    message: string;
    type?: "message" | "join" | "gift" | "purchase";
}

export interface WSLivestreamReactionPayload {
    livestreamId: string;
    reactionType: "heart" | "fire" | "clap" | "wow" | "laugh";
}

export interface WSGiftPayload {
    livestreamId: string;
    giftType: string;
    quantity: number;
}

export interface WSTypingPayload {
    conversationId: string;
}