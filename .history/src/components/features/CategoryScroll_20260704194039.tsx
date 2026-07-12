"use client";

import Link from "next/link";
import type { Category } from "@/db/schema";

interface Props {
    categories: Category[];
}

export default function CategoryScroll({ categories }: Props) {
    if (!categories.length) return null;

    return (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Link
                href="/products"
                className="flex-shrink-0 flex flex-col items-center gap-2 group"
            >
                <div className="w-16 h-16 rounded-2xl bg-surface-700 border border-white/[0.06] group-hover:border-brand-500/30 group-hover:bg-brand-500/5 flex items-center justify-center text-2xl transition-all">
                    🛍️
                </div>
                <span className="text-xs text-neutral-400 group-hover:text-white transition-colors">
                    All
                </span>
            </Link>

            {categories.map((cat) => (
                <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    className="flex-shrink-0 flex flex-col items-center gap-2 group"
                >
                    <div className="w-16 h-16 rounded-2xl bg-surface-700 border border-white/[0.06] group-hover:border-brand-500/30 group-hover:bg-brand-500/5 flex items-center justify-center text-2xl transition-all">
                        {cat.icon || "📦"}
                    </div>
                    <span className="text-xs text-neutral-400 group-hover:text-white transition-colors max-w-[64px] text-center truncate">
                        {cat.name}
                    </span>
                </Link>
            ))}
        </div>
    );
}