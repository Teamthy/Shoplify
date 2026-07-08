import Link from "next/link";

const cards = [
    {
        id: "1",
        title: "Streamer Sale: Cozy Jacket",
        creator: "@maddie",
        price: "$59",
        tags: ["Best seller", "Live"],
    },
    {
        id: "2",
        title: "Glow Phone Light",
        creator: "@jules",
        price: "$22",
        tags: ["Trending", "New"],
    },
    {
        id: "3",
        title: "Travel Makeup Case",
        creator: "@lana",
        price: "$34",
        tags: ["Editor pick"],
    },
];

export default function FeedPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container space-y-8 py-10">
                <header className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Live shopping feed</p>
                    <h1 className="text-4xl font-semibold">Scroll through creator picks</h1>
                    <p className="max-w-2xl text-muted-foreground">
                        A vertical feed built for fast, swipeable product discovery and instant actions.
                    </p>
                </header>

                <div className="space-y-6">
                    {cards.map((card) => (
                        <article key={card.id} className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-semibold text-primary">Live</p>
                                    <h2 className="mt-3 text-2xl font-semibold">{card.title}</h2>
                                    <p className="mt-2 text-sm text-muted-foreground">{card.creator}</p>
                                </div>
                                <div className="rounded-3xl bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm">
                                    {card.price}
                                </div>
                            </div>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {card.tags.map((tag) => (
                                    <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">
                                    Add to cart
                                </button>
                                <Link href={`/products/${card.title.toLowerCase().replace(/\s+/g, "-")}`} className="rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:bg-muted">
                                    View product
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
