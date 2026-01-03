import { devStories } from "@/data/DevStories";
import { DevStory } from "@/types/devStory";

export default async function Story({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const allStories : DevStory[] = devStories;
    const story : DevStory | undefined = allStories.find(story => story.id === Number(id));
    if(!story){
        return(<h2 className="text-center">Story Not Found</h2>)
    }
    return (
        <section className="hero bg-base-200 min-h-[70vh]">
            <div className="hero-content flex-col lg:flex-row">
                <img
                    src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                    <h1 className="text-5xl font-bold">{ story.name }</h1>
                    <p className="py-6"> { story.designation } </p>
                    <p className="py-6"> { story.story } </p>
                </div>
            </div>
        </section>
    );
}