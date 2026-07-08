import { wsClient } from "./client";
import { WS_EVENTS } from "./events";

export function joinLivestream(livestreamId: string): void {
    wsClient.send(WS_EVENTS.LIVESTREAM_JOIN, { livestreamId });
}

export function leaveLivestream(livestreamId: string): void {
    wsClient.send(WS_EVENTS.LIVESTREAM_LEAVE, { livestreamId });
}

export function sendLivestreamChat(
    livestreamId: string,
    message: string
): void {
    wsClient.send(WS_EVENTS.LIVESTREAM_CHAT, { livestreamId, message });
}

export function sendReaction(
    livestreamId: string,
    reactionType: string
): void {
    wsClient.send(WS_EVENTS.LIVESTREAM_REACTION, { livestreamId, reactionType });
}

export function sendTyping(conversationId: string): void {
    wsClient.send(WS_EVENTS.MESSAGE_TYPING, { conversationId });
}

export function stopTyping(conversationId: string): void {
    wsClient.send(WS_EVENTS.MESSAGE_TYPING_STOP, { conversationId });
}