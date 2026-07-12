import Link from "next/link";

const trending = [
  { title: "Glow Sneakers", tag: "Trending", price: "$89", href: "/products/glow-sneakers" },
  { title: "Mini Ring Light", tag: "Top Pick", price: "$24", href: "/products/mini-ring-light" },
  { title: "Streamer Hoodie", tag: "Hot", price: "$54", href: "/products/streamer-hoodie" },
];

const categories = [
  { name: "Beauty", href: "/categories/beauty" },
  { name: "Gadgets", href: "/categories/gadgets" },
  { name: "Home", href: "/categories/home" },
  { name: "Fashion", href: "/categories/fashion" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="page-container space-y-10 py-10">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6 rounded-3xl border border-border bg-card p-8 shadow-card-sm">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              Live now
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">TikTok-inspired social storefront</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Shop fast, watch live, buy with one tap.</h1>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground">
                Discover trending products, flash deals, and creator drops in a feed made for instant shopping.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/feed" className="rounded-2xl bg-primary text-white px-5 py-3 text-center font-semibold transition hover:bg-primary/90">
                Explore the feed
              </Link>
              <Link href="/livestreams" className="rounded-2xl border border-border px-5 py-3 text-center font-semibold transition hover:bg-muted">
                Watch live shopping
              </Link>
            </div>
          </div>

          <aside className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-card-sm">
            <div className="rounded-3xl bg-gradient-to-br from-secondary to-accent p-5 text-white shadow-lg">
              <p className="text-sm uppercase tracking-[0.25em]">Flash sale</p>
              <h2 className="mt-3 text-2xl font-semibold">Up to 45% off</h2>
              <p className="mt-2 text-sm text-secondary-foreground">Limited time drops on creator-picked favorites.</p>
            </div>
            <div className="space-y-4">
              <div className="rounded-3xl bg-background p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Live deal</p>
                <p className="mt-2 text-lg font-semibold">Glow Ring Light</p>
                <span className="text-sm text-primary">$19.99</span>
              </div>
              <div className="rounded-3xl bg-background p-4 shadow-sm">
                <p className="text-sm text-muted-foreground">Trending now</p>
                <p className="mt-2 text-lg font-semibold">Compact Traveler Speaker</p>
                <span className="text-sm text-primary">$34.99</span>
              </div>
            </div>
          </aside>
        </div>

        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Trending products</p>
              <h2 className="text-2xl font-semibold">What shoppers are loving</h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-primary hover:text-primary/80">
              View all products
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {trending.map((item) => (
              <Link key={item.title} href={item.href} className="group rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{item.tag}</span>
                  <span className="rounded-full bg-muted px-3 py-1">In stock</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold transition group-hover:text-primary">{item.title}</h3>
                <p className="mt-4 text-lg font-bold">{item.price}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">AI recommendations</p>
                <h2 className="mt-2 text-2xl font-semibold">Personalized for you</h2>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">Smart picks</span>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-background p-4 shadow-sm">
                <h3 className="font-semibold">Streaming Setup Kit</h3>
                <p className="mt-2 text-sm text-muted-foreground">A creator-favorite bundle designed for live selling.</p>
              </div>
              <div className="rounded-3xl bg-background p-4 shadow-sm">
                <h3 className="font-semibold">Glow Makeup Mirror</h3>
                <p className="mt-2 text-sm text-muted-foreground">Boost engagement with the top beauty stream essential.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Categories</p>
            <div className="mt-5 grid gap-3">
              {categories.map((category) => (
                <Link key={category.name} href={category.href} className="rounded-2xl bg-background px-4 py-3 text-sm font-medium transition hover:bg-muted">
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
