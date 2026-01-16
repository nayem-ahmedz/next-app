export default function FoodDetailsLoading() {
    return (
        <section className="container mx-auto px-4 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Image Skeleton */}
                <div className="rounded-xl overflow-hidden">
                    <div className="skeleton w-full h-80 md:h-full"></div>
                </div>

                {/* Details Skeleton */}
                <div className="space-y-5">
                    {/* Title */}
                    <div className="skeleton h-8 w-3/4"></div>

                    {/* Badges */}
                    <div className="flex gap-3">
                        <div className="skeleton h-6 w-20"></div>
                        <div className="skeleton h-6 w-20"></div>
                    </div>

                    {/* Price */}
                    <div className="skeleton h-6 w-32"></div>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4">
                        <div className="skeleton h-11 w-36"></div>
                        <div className="skeleton h-11 w-32"></div>
                    </div>
                </div>

            </div>
        </section>
    );
}