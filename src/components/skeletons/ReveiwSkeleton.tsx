export default function ReveiwSkeleton() {
    return (
        <div className="card bg-base-100 shadow-md">
            <div className="card-body space-y-4">

                {/* User */}
                <div className="flex items-center gap-4">
                    <div className="skeleton w-12 h-12 rounded-full"></div>
                    <div className="space-y-2">
                        <div className="skeleton h-4 w-32"></div>
                        <div className="skeleton h-3 w-24"></div>
                    </div>
                </div>

                {/* Rating */}
                <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="skeleton w-4 h-4"></div>
                    ))}
                </div>

                {/* Review Text */}
                <div className="space-y-2">
                    <div className="skeleton h-4 w-full"></div>
                    <div className="skeleton h-4 w-11/12"></div>
                    <div className="skeleton h-4 w-10/12"></div>
                </div>

                {/* Footer */}
                <div className="flex justify-between">
                    <div className="skeleton h-4 w-20"></div>
                    <div className="skeleton h-8 w-16"></div>
                </div>

            </div>
        </div>
    );
}