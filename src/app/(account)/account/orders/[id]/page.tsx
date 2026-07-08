export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <div className="p-8"><h1>Order {id}</h1></div>;
}