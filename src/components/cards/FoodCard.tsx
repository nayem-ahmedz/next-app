import { foodCardT } from "@/types/foodCardT";
import Link from "next/link";
import AddToCart from "../ui/buttons/AddToCart";

export default function FoodCard({food} : {food: foodCardT}) {
    return (
        <div className="card bg-base-100 shadow-md">
            <figure className="h-56 overflow-hidden">
                <img
                    src={food.foodImg} alt={food.title} className="object-cover w-full h-full"
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg font-semibold">
                    {food.title}
                </h2>
                <p className="text-sm text-gray-500">
                    {food.category}
                </p>
                <p>
                    Price : {food.price}
                </p>
                <div className="card-actions justify-end mt-4">
                    <Link href={`/foods/${food.id}`} className="btn btn-outline btn-sm">
                        View Details
                    </Link>
                    <AddToCart foodId={food.id} />
                </div>
            </div>
        </div>
    );
}