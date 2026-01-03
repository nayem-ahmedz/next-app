import Title from "@/components/others/Title";
import Card from "@/components/stories/Card";
import { devStories } from "@/data/DevStories";
import { DevStory } from "@/types/devStory";

export default function Stories(){
    const stories : DevStory[] = devStories;
    return(
        <section>
            <Title>Developer Stories</Title>
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {
                    stories.map(story => <Card key={story.id} story={story} />)
                }
            </section>
        </section>
    );
}