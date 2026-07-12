import Link from "next/link";
import { ArrowRight, Rocket, ShoppingBag, Sparkles, Store, Video } from "lucide-react";

const pillars = [
    {
        title: "Commerce Core",
        description: "Unified storefront, product discovery, cart, checkout, and order management.",
        icon: ShoppingBag,
    },
    {
        title: "Creator & Merchant Tools",
        description: "Seller centers, creator studios, campaigns, affiliate workflows, and livestream tooling.",
        icon: Store,
    },
    {
        title: "AI & Growth",
        description: "Recommendations, search ranking, moderation, and analytics-powered personalization.",
        icon: Sparkles,
    },
    {
        title: "Live Social Experience",
        description: "TikTok-style feed cards, live shopping, reactions, and instant purchase flow.",
        icon: Video,
    },
];

const phases = [
    {
        phase: "Phase 1",
        title: "Foundation",
        body: "Authentication, role-based access, product and store APIs, and data seeding are being completed first.",
    },
    {
        phase: "Phase 2",
        title: "Commerce Core",
        body: "Cart, checkout, payments, order tracking, and fulfillment workflows are being connected end to end.",
    },
    {
        phase: "Phase 3",
        title: "Creator & Merchant Workspaces",
        body: "Seller dashboards, creator studios, affiliate tools, and livestream management will be expanded next.",
    },
    {
        phase: "Phase 4",
        title: "AI & Production Readiness",
        body: "Recommendation engines, moderation, analytics, monitoring, and deployment hardening will complete the platform.",
    },
];

export default function RoadmapPage() {
    return (
        <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12">
            <section className="rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-950 via-surface-950 to-surface-900 p-8 shadow-2xl shadow-brand-950/30">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-sm text-brand-300">
                    <Rocket className="h-4 w-4" />
                    Teamart-go_next Vision
                </div>
                <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
                    <div>
                        <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                            A unified social commerce platform for creators, merchants, customers, and admins.
                        </h1>
                        <p className="mt-4 max-w-2xl text-base text-neutral-400 sm:text-lg">
                            This roadmap translates the master PRD into a practical product plan that starts with a strong storefront foundation and expands toward a full multi-tenant commerce platform.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <p className="text-sm font-medium text-neutral-300">Current focus</p>
                        <p className="mt-2 text-2xl font-semibold text-white">Foundation + Commerce</p>
                        <p className="mt-2 text-sm text-neutral-400">
                            Building durable authentication, real product flows, and a scalable architecture for the next stages.
                        </p>
                    </div>
                </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
                {pillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                        <div key={pillar.title} className="card rounded-2xl border border-white/10 p-6">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">
                                <Icon className="h-5 w-5" />
                            </div>
                            <h2 className="text-lg font-semibold text-white">{pillar.title}</h2>
                            <p className="mt-2 text-sm text-neutral-400">{pillar.description}</p>
                        </div>
                    );
                })}
            </section>

            <section className="rounded-3xl border border-white/10 bg-surface-900/70 p-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-400">Delivery plan</p>
                        <h2 className="text-2xl font-semibold text-white">Implementation phases</h2>
                    </div>
                    <Link href="/" className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300">
                        Back home <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid gap-4">
                    {phases.map((item) => (
                        <div key={item.phase} className="rounded-2xl border border-white/10 bg-surface-950/70 p-5">
                            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-brand-400">{item.phase}</p>
                                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                                </div>
                                <p className="max-w-2xl text-sm text-neutral-400">{item.body}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
