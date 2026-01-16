export default async function FoodDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const res = await fetch(` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    const data = await res.json();
    const food = data.details;
    return (
        <section className="container mx-auto px-4 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Image */}
                <div className="rounded-xl overflow-hidden shadow-md">
                    <img
                        src={food.foodImg}
                        alt={food.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Details */}
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{food.title}</h1>

                    <div className="flex gap-3">
                        <span className="badge badge-outline">{food.category}</span>
                        <span className="badge badge-outline">{food.area}</span>
                    </div>

                    <p className="text-xl font-semibold text-primary">
                        ৳ {food.price}
                    </p>

                    <div className="flex gap-4 pt-4">
                        <a
                            href={food.video}
                            target="_blank"
                            className="btn btn-outline"
                            rel="noreferrer"
                        >
                            Watch Recipe
                        </a>

                        <button className="btn btn-primary">
                            Add to Cart
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}