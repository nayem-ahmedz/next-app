import FoodSkeleton from "@/components/skeletons/FoodSkeleton";

export default function Loading() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {
                [...Array(12)].map((_, index) => <FoodSkeleton key={index} />)
            }
        </section>
    );
}