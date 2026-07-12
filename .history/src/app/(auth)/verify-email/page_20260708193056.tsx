import Link from "next/link";

export default function VerifyEmailPage() {
    return (
        <main className="min-h-screen bg-muted/20 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-card-sm">
                <h1 className="text-3xl font-semibold">Verify your email</h1>
                <p className="mt-2 text-sm text-muted-foreground">Check your inbox for the verification link and continue to your dashboard.</p>
                <div className="mt-8 space-y-4 rounded-3xl bg-background p-6 text-sm text-muted-foreground">
                    <p>Didn’t receive the email?</p>
                    <button className="rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">
                        Resend verification link
                    </button>
                </div>
                <p className="mt-6 text-sm text-muted-foreground">
                    Back to <Link href="/login" className="text-primary hover:underline">Sign in</Link>
                </p>
            </div>
        </main>
    );
}
