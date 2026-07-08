export default function CheckoutPaymentPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <h1 className="text-3xl font-semibold">Payment method</h1>
                    <form className="mt-8 space-y-5">
                        <label className="block">
                            <span className="text-sm font-medium text-foreground">Card number</span>
                            <input className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                        </label>
                        <div className="grid gap-4 md:grid-cols-2">
                            <label className="block">
                                <span className="text-sm font-medium text-foreground">Expiry</span>
                                <input className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                            </label>
                            <label className="block">
                                <span className="text-sm font-medium text-foreground">CVC</span>
                                <input className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                            </label>
                        </div>
                        <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Continue to review</button>
                    </form>
                </div>
            </section>
        </main>
    );
}
