import { reviewT } from "@/types/reviewT";

type ReviewCardProps = {
    review: reviewT;
};

export function ReviewCard({ review }: ReviewCardProps) {
    return (
        <div className="card bg-base-100 shadow-md">
            <div className="card-body space-y-4">

                {/* User Info */}
                <div className="flex items-center gap-4">
                    <img
                        src={review.photo}
                        alt={review.user}
                        className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-semibold">{review.user}</h3>
                        <p className="text-sm text-gray-500">
                            {new Date(review.date).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <span
                            key={i}
                            className={i < review.rating ? "text-yellow-400" : "text-gray-300"}
                        >
                            ★
                        </span>
                    ))}
                </div>

                {/* Review Text */}
                <p className="text-sm leading-relaxed text-gray-700">{review.review}</p>

                {/* Likes */}
                <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-gray-500">👍 {review.likes.length} likes</span>
                    <button className="btn btn-ghost btn-sm">Like</button>
                </div>
            </div>
        </div>
    );
}