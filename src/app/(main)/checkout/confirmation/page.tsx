import Link from "next/link";

export default function CheckoutConfirmationPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container py-10">
                <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-card-sm">
                    <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Order complete</p>
                    <h1 className="mt-4 text-4xl font-semibold">Thank you for your purchase!</h1>
                    <p className="mt-4 text-muted-foreground">
                        Your order is confirmed and will be shipped soon. We’ve sent an email with the order details.
                    </p>
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Link href="/" className="rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Continue shopping</Link>
                        <Link href="/account/orders" className="rounded-2xl border border-border bg-background px-6 py-3 text-sm font-semibold transition hover:bg-muted">View orders</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
