'use client';
import { ReviewCard } from "@/components/cards/ReviewCard";
import { reviewT } from "@/types/reviewT";
import { useEffect, useState } from "react";
import ReviewLoading from "./ReviewLoading";

export default function Reveiws() {
    const [reviews, setReviews] = useState<reviewT[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetch(' https://taxi-kitchen-api.vercel.app/api/v1/reviews')
            .then(res => res.json())
            .then(data => {
                setReviews(data.reviews);
                setLoading(false);
            })
    }, []);
    if(loading) return <ReviewLoading />
    return (
        <section>
            <h2>Total Reviews : {reviews.length}</h2>
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {
                    reviews.map(review => <ReviewCard review={review} key={review.id} />)
                }
            </section>
        </section>
    );
}