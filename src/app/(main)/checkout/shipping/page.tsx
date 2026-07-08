import Link from "next/link";

export default function CheckoutShippingPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Shipping method</p>
                    <h1 className="mt-3 text-3xl font-semibold">Choose delivery options</h1>
                    <div className="mt-8 space-y-4">
                        <div className="rounded-3xl border border-border bg-background p-5">
                            <h2 className="font-semibold">Standard shipping</h2>
                            <p className="mt-2 text-sm text-muted-foreground">Free delivery in 4-7 business days.</p>
                        </div>
                        <div className="rounded-3xl border border-border bg-background p-5">
                            <h2 className="font-semibold">Express shipping</h2>
                            <p className="mt-2 text-sm text-muted-foreground">$12.99 for 1-2 business day delivery.</p>
                        </div>
                    </div>
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-between">
                        <Link href="/checkout/address" className="rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:bg-muted">Back to address</Link>
                        <Link href="/checkout/review" className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Continue to review</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
