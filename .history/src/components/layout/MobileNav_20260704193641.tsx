"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Home, Package, Video, ShoppingBag, User, Store, LayoutDashboard } from "lucide-react";
import type { CurrentUser } from "@/lib/auth";

interface Props {
    user: CurrentUser | null;
}

export default function MobileNav({ user }: Props) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="lg:hidden btn-ghost p-2"
                aria-label="Open menu"
            >
                <Menu className="w-5 h-5" />
            </button>

            {open && (
                <div className="fixed inset-0 z-[100] lg:hidden">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />
                    <div className="absolute right-0 top-0 bottom-0 w-72 bg-surface-800 border-l border-white/[0.06] p-6 flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <span className="font-bold text-lg">Menu</span>
                            <button onClick={() => setOpen(false)} className="btn-ghost p-2">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-1">
                            {[
                                { href: "/", label: "Home", icon: Home },
                                { href: "/products", label: "Products", icon: Package },
                                { href: "/livestream", label: "Live Now", icon: Video },
                                { href: "/cart", label: "Cart", icon: ShoppingBag },
                            ].map(({ href, label, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    className="sidebar-item"
                                >
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </Link>
                            ))}
                        </nav>

                        {user && (
                            <>
                                <div className="divider my-4" />
                                <nav className="flex flex-col gap-1">
                                    {user.role === "admin" && (
                                        <Link href="/admin" onClick={() => setOpen(false)} className="sidebar-item">
                                            <LayoutDashboard className="w-4 h-4" />
                                            Admin Panel
                                        </Link>
                                    )}
                                    {user.role === "merchant" && (
                                        <Link href="/seller" onClick={() => setOpen(false)} className="sidebar-item">
                                            <Store className="w-4 h-4" />
                                            Seller Center
                                        </Link>
                                    )}
                                    {user.role === "creator" && (
                                        <Link href="/creator" onClick={() => setOpen(false)} className="sidebar-item">
                                            <Video className="w-4 h-4" />
                                            Creator Studio
                                        </Link>
                                    )}
                                    <Link href="/orders" onClick={() => setOpen(false)} className="sidebar-item">
                                        <Package className="w-4 h-4" />
                                        My Orders
                                    </Link>
                                    <Link href="/profile" onClick={() => setOpen(false)} className="sidebar-item">
                                        <User className="w-4 h-4" />
                                        Profile
                                    </Link>
                                </nav>
                            </>
                        )}

                        {!user && (
                            <div className="mt-auto flex flex-col gap-2">
                                <Link
                                    href="/login"
                                    onClick={() => setOpen(false)}
                                    className="btn-secondary w-full justify-center"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    onClick={() => setOpen(false)}
                                    className="btn-primary w-full justify-center"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}