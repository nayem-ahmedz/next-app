export interface DevStory{
    id: number;
    name: string;
    designation: string;
    image: string;
    story: string;
    skills?: string[];
    location?: string;
    isFeatured?: boolean;
}