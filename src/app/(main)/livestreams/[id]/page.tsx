import Link from "next/link";

export default async function LivestreamPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container space-y-8 py-10">
                <div className="grid gap-8 xl:grid-cols-[2fr_0.85fr]">
                    <div className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                        <div className="aspect-video rounded-[2rem] bg-muted" />
                        <div className="flex flex-wrap items-center gap-4">
                            <div>
                                <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Live stream</p>
                                <h1 className="mt-2 text-3xl font-semibold">Creator showcase {id}</h1>
                            </div>
                            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">Live</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Watch the stream, explore products, and shop directly from the live experience.
                        </p>
                    </div>

                    <aside className="space-y-6">
                        <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                            <h2 className="text-xl font-semibold">Featured products</h2>
                            <div className="mt-4 space-y-4">
                                <div className="rounded-3xl bg-background p-4">
                                    <p className="font-semibold">Neon Ring Light</p>
                                    <p className="text-sm text-muted-foreground">$22 • 12 left</p>
                                </div>
                                <div className="rounded-3xl bg-background p-4">
                                    <p className="font-semibold">Compact Speaker</p>
                                    <p className="text-sm text-muted-foreground">$34 • 18 left</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                            <h2 className="text-xl font-semibold">Live chat</h2>
                            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                                <p><span className="font-semibold text-foreground">@nova:</span> Love this setup!</p>
                                <p><span className="font-semibold text-foreground">@zane:</span> Will it ship today?</p>
                                <p><span className="font-semibold text-foreground">@ivy:</span> Add to cart please!</p>
                            </div>
                        </div>
                    </aside>
                </div>

                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <h2 className="text-xl font-semibold">Ready to shop?</h2>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Add to cart</button>
                        <button className="rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:bg-muted">Share</button>
                        <Link href="/products" className="rounded-2xl bg-muted px-5 py-3 text-sm font-semibold transition hover:bg-muted/90">Browse related</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
