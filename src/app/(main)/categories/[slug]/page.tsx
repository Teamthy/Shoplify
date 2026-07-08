export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <div className="p-8"><h1 className="text-2xl font-bold">Category: {slug}</h1></div>;
}