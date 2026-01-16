export default function FoodSkeleton() {
    return (
        <div className="card bg-base-100 shadow-md">
            <div className="skeleton h-56 w-full"></div>

            <div className="card-body space-y-3">
                <div className="skeleton h-5 w-3/4"></div>
                <div className="skeleton h-4 w-full"></div>
                <div className="skeleton h-4 w-5/6"></div>

                <div className="flex justify-end gap-2 mt-4">
                    <div className="skeleton h-10 w-24"></div>
                    <div className="skeleton h-10 w-28"></div>
                </div>
            </div>
        </div>
    );
}