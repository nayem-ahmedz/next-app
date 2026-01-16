export type reviewT = {
    id: number;
    user: string;
    email: string;
    photo: string;
    rating: number; // 1-5
    review: string;
    likes: string[]; // array of user emails who liked
    date: string; // ISO date string
};