export default async function LivestreamPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <div className="p-8"><h1 className="text-2xl font-bold">Livestream {id}</h1></div>;
}