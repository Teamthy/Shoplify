"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface Props {
    images: string[];
    name: string;
}

export default function ProductImageGallery({ images, name }: Props) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [zoomed, setZoomed] = useState(false);

    if (!images.length) {
        return (
            <div className="aspect-square bg-surface-700 rounded-2xl flex items-center justify-center text-neutral-700">
                <ZoomIn className="w-16 h-16" />
            </div>
        );
    }

    function prev() {
        setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    }

    function next() {
        setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    }

    return (
        <div className="space-y-3">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface-700 group">
                <img
                    src={images[activeIndex]}
                    alt={`${name} - Image ${activeIndex + 1}`}
                    className="w-full h-full object-cover"
                />

                {/* Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prev}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={next}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </>
                )}

                {/* Counter */}
                {images.length > 1 && (
                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 rounded-lg text-xs text-white">
                        {activeIndex + 1} / {images.length}
                    </div>
                )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${i === activeIndex
                                    ? "border-brand-500"
                                    : "border-transparent opacity-60 hover:opacity-100"
                                }`}
                        >
                            <img
                                src={img}
                                alt={`${name} thumbnail ${i + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}