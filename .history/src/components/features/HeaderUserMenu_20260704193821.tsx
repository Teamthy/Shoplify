"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ChevronDown,
    User,
    Package,
    Store,
    Video,
    LayoutDashboard,
    LogOut,
    Heart,
    Wallet,
} from "lucide-react";
import type { CurrentUser } from "@/lib/auth";
import { getInitials } from "@/lib/utils";

interface Props {
    user: CurrentUser;
}

export default function HeaderUserMenu({ user }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        function handler(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    async function handleLogout() {
        await fetch("/api/auth", { method: "DELETE" });
        router.push("/");
        router.refresh();
    }

    const initials = getInitials(
        user.profile?.firstName,
        user.profile?.lastName,
        user.profile?.displayName
    );

    const menuItems = [
        { href: "/orders", label: "My Orders", icon: Package },
        { href: "/wishlist", label: "Wishlist", icon: Heart },
        { href: "/wallet", label: "Wallet", icon: Wallet },
        ...(user.role === "admin"
            ? [{ href: "/admin", label: "Admin Panel", icon: LayoutDashboard }]
            : []),
        ...(user.role === "merchant"
            ? [{ href: "/seller", label: "Seller Center", icon: Store }]
            : []),
        ...(user.role === "creator"
            ? [{ href: "/creator", label: "Creator Studio", icon: Video }]
            : []),
        { href: "/profile", label: "Profile", icon: User },
    ];

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 btn-ghost px-2 py-1.5"
            >
                <div className="avatar-sm">
                    {user.profile?.avatar ? (
                        <img
                            src={user.profile.avatar}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-8 h-8 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 text-xs font-bold">
                            {initials}
                        </div>
                    )}
                </div>
                <span className="hidden md:block text-sm font-medium text-neutral-300 max-w-[100px] truncate">
                    {user.profile?.displayName ||
                        user.profile?.firstName ||
                        user.email.split("@")[0]}
                </span>
                <ChevronDown
                    className={`w-4 h-4 text-neutral-500 transition-transform ${open ? "rotate-180" : ""
                        }`}
                />
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-2 w-56 card shadow-xl py-2 z-50">
                    <div className="px-3 py-2 border-b border-white/[0.06] mb-1">
                        <p className="text-sm font-semibold text-white truncate">
                            {user.profile?.displayName ||
                                `${user.profile?.firstName || ""} ${user.profile?.lastName || ""}`.trim() ||
                                "User"}
                        </p>
                        <p className="text-xs text-neutral-500 truncate">{user.email}</p>
                        <span className="badge badge-blue mt-1 capitalize">{user.role}</span>
                    </div>

                    {menuItems.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-colors mx-1 rounded-xl"
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                        </Link>
                    ))}

                    <div className="border-t border-white/[0.06] mt-1 pt-1">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors mx-1 rounded-xl text-left"
                            style={{ width: "calc(100% - 8px)" }}
                        >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}