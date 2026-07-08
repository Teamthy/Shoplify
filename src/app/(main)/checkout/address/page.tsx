export default function CheckoutAddressPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container py-10">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-card-sm">
                    <h1 className="text-3xl font-semibold">Shipping address</h1>
                    <form className="mt-8 space-y-5">
                        <div className="grid gap-4 md:grid-cols-2">
                            <label className="block">
                                <span className="text-sm font-medium text-foreground">First name</span>
                                <input className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                            </label>
                            <label className="block">
                                <span className="text-sm font-medium text-foreground">Last name</span>
                                <input className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                            </label>
                        </div>
                        <label className="block">
                            <span className="text-sm font-medium text-foreground">Email</span>
                            <input type="email" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                        </label>
                        <label className="block">
                            <span className="text-sm font-medium text-foreground">Shipping address</span>
                            <input className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                        </label>
                        <div className="flex flex-wrap gap-4">
                            <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">Continue</button>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}
