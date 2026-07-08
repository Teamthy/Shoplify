export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <div className="p-8"><h1 className="text-2xl font-bold">Store: {slug}</h1></div>;
}