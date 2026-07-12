import Link from "next/link";

const variants = ["Black", "White", "Neon Pink"];
const reviews = [
    { id: 1, author: "Mia", rating: 5, text: "Looks amazing on live product drops." },
    { id: 2, author: "Noah", rating: 4, text: "Great value for creators and shoppers." },
];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const title = slug.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container space-y-8 py-10">
                <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
                    <div className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                        <div className="aspect-video rounded-[2rem] bg-muted" />
                        <div className="grid grid-cols-3 gap-4">
                            {variants.map((variant) => (
                                <button key={variant} className="rounded-3xl border border-border bg-background px-4 py-3 text-sm transition hover:border-primary">
                                    {variant}
                                </button>
                            ))}
                        </div>
                    </div>

                    <aside className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                        <div>
                            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Product detail</p>
                            <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
                            <p className="mt-4 text-lg font-bold text-primary">$59.00</p>
                        </div>
                        <div className="space-y-4">
                            <button className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Add to cart</button>
                            <button className="w-full rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:bg-muted">Buy now</button>
                        </div>
                        <div className="rounded-3xl bg-background p-5 text-sm text-muted-foreground">
                            <p>Free shipping on orders over $75 and 30-day returns.</p>
                        </div>
                    </aside>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
                    <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                        <h2 className="text-xl font-semibold">Product description</h2>
                        <p className="mt-4 text-muted-foreground">
                            This item is designed for live selling and fast customer experiences, with seamless checkout support and high-engagement styling.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                            <h3 className="text-lg font-semibold">Customer reviews</h3>
                            <div className="mt-4 space-y-4">
                                {reviews.map((review) => (
                                    <div key={review.id} className="rounded-3xl bg-background p-4">
                                        <p className="font-semibold">{review.author}</p>
                                        <p className="mt-1 text-sm text-muted-foreground">{Array(review.rating).fill("★").join("")}</p>
                                        <p className="mt-2 text-sm">{review.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                            <h3 className="text-lg font-semibold">Shipping & returns</h3>
                            <p className="mt-3 text-sm text-muted-foreground">Fast delivery with secure tracking and a friendly return policy for every order.</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <p className="text-sm text-muted-foreground">Looking for more like this?</p>
                    <Link href="/products" className="rounded-2xl bg-muted px-4 py-2 text-sm font-semibold transition hover:bg-muted/90">Back to products</Link>
                </div>
            </section>
        </main>
    );
}
