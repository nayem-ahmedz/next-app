'use client';

import { useRouter, useSearchParams } from "next/navigation";


export default function Search() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const search = formData.get('search')?.toString();
        if(!search) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set('search', search);
        router.push(`?${params.toString()}`);
    }
    return (
        <form className="join my-4" onSubmit={handleSubmit}>
            <div>
                <label className="input validator join-item">
                    <input type="text" placeholder="write something" name='search' required />
                </label>
                <div className="validator-hint hidden">Write something and then search, hala</div>
            </div>
            <button className="btn btn-neutral join-item">Search</button>
        </form>
    );
}