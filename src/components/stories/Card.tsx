import { DevStory } from "@/types/devStory";
import Link from "next/link";

interface CardProps{
    story: DevStory;
}

export default function Card({story} : CardProps) {
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img src="https://systass.org/wp-content/uploads/2023/11/placeholder-2-1.png" alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title"> {story.name} </h2>
                <p className="text-base"> { story.designation } </p>
                <p>
                    {
                        story.story.slice(0,110)
                    }...
                </p>
                <div className="card-actions justify-end">
                    <Link href={`/stories/${story.id}`} className="btn btn-primary">Read more</Link>
                </div>
            </div>
        </div>
    );
}