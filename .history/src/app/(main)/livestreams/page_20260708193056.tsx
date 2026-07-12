import Link from "next/link";

const streams = [
    { id: "live-1", title: "Beauty Launch Party", host: "@nova", viewers: "3.2k" },
    { id: "live-2", title: "Gadget Showcase", host: "@zane", viewers: "1.8k" },
    { id: "live-3", title: "Home Decor Drop", host: "@ivy", viewers: "920" },
];

export default function LivestreamsPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <section className="page-container space-y-8 py-10">
                <header className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">Live now</p>
                    <h1 className="text-4xl font-semibold">Watch livestreams</h1>
                </header>

                <div className="grid gap-6 xl:grid-cols-3">
                    {streams.map((stream) => (
                        <Link key={stream.id} href={`/livestreams/${stream.id}`} className="group rounded-3xl border border-border bg-card p-6 shadow-card-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                            <div className="aspect-video rounded-[2rem] bg-muted" />
                            <p className="mt-5 text-sm text-muted-foreground">{stream.viewers} viewers</p>
                            <h2 className="mt-3 text-2xl font-semibold group-hover:text-primary">{stream.title}</h2>
                            <p className="mt-2 text-sm text-muted-foreground">Host: {stream.host}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
