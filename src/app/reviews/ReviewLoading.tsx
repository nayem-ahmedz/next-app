import ReveiwSkeleton from "@/components/skeletons/ReveiwSkeleton";

export default function ReviewLoading() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {
                [...Array(12)].map((_, index) => <ReveiwSkeleton key={index} />)
            }
        </section>
    );
}