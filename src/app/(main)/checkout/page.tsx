import Link from "next/link";

export default function CheckoutPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Checkout</p>
                    <h1 className="mt-3 text-3xl font-semibold">Complete your order</h1>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        <Link href="/checkout/address" className="rounded-3xl border border-border bg-background px-5 py-6 text-center transition hover:border-primary">
                            <h2 className="text-lg font-semibold">1. Address</h2>
                            <p className="mt-2 text-sm text-muted-foreground">Shipping details</p>
                        </Link>
                        <Link href="/checkout/payment" className="rounded-3xl border border-border bg-background px-5 py-6 text-center transition hover:border-primary">
                            <h2 className="text-lg font-semibold">2. Payment</h2>
                            <p className="mt-2 text-sm text-muted-foreground">Billing method</p>
                        </Link>
                        <Link href="/checkout/review" className="rounded-3xl border border-border bg-background px-5 py-6 text-center transition hover:border-primary">
                            <h2 className="text-lg font-semibold">3. Review</h2>
                            <p className="mt-2 text-sm text-muted-foreground">Confirm order</p>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
