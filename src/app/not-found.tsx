import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <div className="flex max-w-md flex-col items-center gap-6 text-center">
                <div className="space-y-2">
                    <p className="text-8xl font-black text-primary">404</p>
                    <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
                    <p className="text-muted-foreground">
                        Sorry, we couldn&apos;t find the page you&apos;re looking for.
                    </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        <Home className="h-4 w-4" />
                        Back to home
                    </Link>
                    <Link
                        href="/search"
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                    >
                        <Search className="h-4 w-4" />
                        Search products
                    </Link>
                </div>
            </div>
        </div>
    );
}