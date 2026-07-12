import Link from "next/link";

const products = [
    { slug: "glow-sneakers", name: "Glow Sneakers", price: "$89", category: "Fashion" },
    { slug: "mini-ring-light", name: "Mini Ring Light", price: "$24", category: "Gadgets" },
    { slug: "streamer-hoodie", name: "Streamer Hoodie", price: "$54", category: "Fashion" },
    { slug: "portable-speaker", name: "Portable Speaker", price: "$39", category: "Electronics" },
];

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container space-y-8 py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Browse products</p>
                            <h1 className="mt-2 text-3xl font-semibold">Search, filter, and shop.</h1>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input type="search" placeholder="Search products" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                            <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Filter</button>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {products.map((product) => (
                        <Link key={product.slug} href={`/products/${product.slug}`} className="group rounded-3xl border border-border bg-card p-6 shadow-card-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                            <div className="aspect-[4/3] rounded-[2rem] bg-muted" />
                            <p className="mt-5 text-sm text-muted-foreground">{product.category}</p>
                            <h2 className="mt-2 text-xl font-semibold group-hover:text-primary">{product.name}</h2>
                            <p className="mt-3 text-lg font-bold">{product.price}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
