import Link from "next/link";

export default function CheckoutReviewPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <h1 className="text-3xl font-semibold">Review your order</h1>
                    <div className="mt-8 space-y-4">
                        <div className="rounded-3xl bg-background p-5">
                            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Shipping</p>
                            <p className="mt-2">123 Main Street, Apt 4B</p>
                        </div>
                        <div className="rounded-3xl bg-background p-5">
                            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Payment</p>
                            <p className="mt-2">Visa ending in 4242</p>
                        </div>
                        <div className="rounded-3xl bg-background p-5">
                            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Order total</p>
                            <p className="mt-2 text-lg font-semibold">$146.00</p>
                        </div>
                    </div>
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-between">
                        <Link href="/checkout/payment" className="rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:bg-muted">Edit payment</Link>
                        <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Place order</button>
                    </div>
                </div>
            </section>
        </main>
    );
}
