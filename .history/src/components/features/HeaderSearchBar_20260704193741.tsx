"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function HeaderSearchBar() {
    const [query, setQuery] = useState("");
    const [focused, setFocused] = useState(false);
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const { data } = useQuery({
        queryKey: ["search-suggestions", query],
        queryFn: async () => {
            if (!query.trim() || query.length < 2) return null;
            const res = await fetch(
                `/api/products?search=${encodeURIComponent(query)}&limit=5`
            );
            return res.json();
        },
        enabled: query.length >= 2,
        staleTime: 10000,
    });

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setFocused(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/products?search=${encodeURIComponent(query.trim())}`);
            setFocused(false);
            inputRef.current?.blur();
        }
    }

    const suggestions: any[] = data?.products || [];
    const showDropdown = focused && query.length >= 2 && suggestions.length > 0;

    return (
        <div ref={containerRef} className="relative">
            <form onSubmit={handleSubmit}>
                <div className="relative">
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setFocused(true)}
                        placeholder="Search products, creators, stores..."
                        className="input-field !py-2.5 !pr-10 !bg-surface-700/50"
                    />
                    {query ? (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    ) : (
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    )}
                </div>
            </form>

            {showDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 card shadow-xl overflow-hidden z-50">
                    <div className="p-2">
                        {suggestions.map((p: any) => {
                            const images = Array.isArray(p.images)
                                ? p.images
                                : JSON.parse(p.images || "[]");
                            return (
                                <button
                                    key={p.id}
                                    onClick={() => {
                                        router.push(`/products/${p.id}`);
                                        setFocused(false);
                                        setQuery("");
                                    }}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-700 transition-colors text-left"
                                >
                                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-700 flex-shrink-0">
                                        {images[0] && (
                                            <img
                                                src={images[0]}
                                                alt={p.name}
                                                className="w-full h-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-white truncate">
                                            {p.name}
                                        </p>
                                        <p className="text-xs text-neutral-500">
                                            ${parseFloat(p.price).toFixed(2)}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                        {query.trim() && (
                            <button
                                onClick={() => {
                                    router.push(
                                        `/products?search=${encodeURIComponent(query.trim())}`
                                    );
                                    setFocused(false);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-surface-700 transition-colors text-sm text-brand-400"
                            >
                                <Search className="w-4 h-4" />
                                Search for "{query}"
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}