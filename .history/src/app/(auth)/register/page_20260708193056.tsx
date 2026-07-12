import Link from "next/link";

export default function RegisterPage() {
    return (
        <main className="min-h-screen bg-muted/20 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-card-sm">
                <h1 className="text-3xl font-semibold">Create account</h1>
                <p className="mt-2 text-sm text-muted-foreground">Join Teamart and shop creator drops faster.</p>
                <form className="mt-8 space-y-5">
                    <label className="block">
                        <span className="text-sm font-medium text-foreground">Name</span>
                        <input type="text" placeholder="Your name" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium text-foreground">Email</span>
                        <input type="email" placeholder="you@example.com" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium text-foreground">Password</span>
                        <input type="password" placeholder="••••••••" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
                    </label>
                    <button type="submit" className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">
                        Create account
                    </button>
                </form>
                <p className="mt-6 text-sm text-muted-foreground">
                    Already have an account? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
                </p>
            </div>
        </main>
    );
}
