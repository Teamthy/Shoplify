"use client";

import { useEffect, useState } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

export type ToastType = "success" | "error" | "info";

export interface Toast {
    id: string;
    type: ToastType;
    message: string;
}

// Global toast store
let listeners: ((toasts: Toast[]) => void)[] = [];
let toasts: Toast[] = [];

function emit() {
    listeners.forEach((l) => l([...toasts]));
}

export function toast(message: string, type: ToastType = "info") {
    const id = Math.random().toString(36).slice(2);
    toasts = [...toasts, { id, type, message }];
    emit();
    setTimeout(() => {
        toasts = toasts.filter((t) => t.id !== id);
        emit();
    }, 4000);
}

export function Toaster() {
    const [items, setItems] = useState<Toast[]>([]);

    useEffect(() => {
        listeners.push(setItems);
        return () => {
            listeners = listeners.filter((l) => l !== setItems);
        };
    }, []);

    function dismiss(id: string) {
        toasts = toasts.filter((t) => t.id !== id);
        emit();
    }

    if (!items.length) return null;

    return (
        <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 max-w-sm">
            {items.map((item) => (
                <div
                    key={item.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium animate-slide-in
            ${item.type === "success"
                            ? "bg-green-950 border-green-500/20 text-green-400"
                            : item.type === "error"
                                ? "bg-red-950 border-red-500/20 text-red-400"
                                : "bg-surface-700 border-white/10 text-white"
                        }`}
                >
                    {item.type === "success" ? (
                        <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : item.type === "error" ? (
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                        <Info className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span className="flex-1">{item.message}</span>
                    <button
                        onClick={() => dismiss(item.id)}
                        className="ml-2 text-current opacity-60 hover:opacity-100"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}