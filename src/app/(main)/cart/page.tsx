import Link from "next/link";

const cartItems = [
    { name: "Glow Sneakers", price: "$89", qty: 1 },
    { name: "Mini Ring Light", price: "$24", qty: 2 },
];

export default function CartPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container space-y-8 py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <h1 className="text-3xl font-semibold">Shopping cart</h1>
                    <div className="mt-8 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.name} className="flex flex-col gap-3 rounded-3xl border border-border bg-background p-5 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">Qty: {item.qty}</p>
                                </div>
                                <p className="text-lg font-bold">{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <aside className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Subtotal</span>
                        <span>$137</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                        <span>Shipping</span>
                        <span>$9</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span>$146</span>
                    </div>
                    <Link href="/checkout" className="mt-6 block rounded-2xl bg-primary px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-primary/90">
                        Proceed to checkout
                    </Link>
                </aside>
            </section>
        </main>
    );
}
