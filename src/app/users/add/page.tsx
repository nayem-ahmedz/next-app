'use client';

import { useRouter } from "next/navigation";

export default function Page() {
    const router = useRouter();
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const email = formData.get('email');
        try {
            const res = await fetch('http://localhost:3000/api/user', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email })
            });
            const data = await res.json();
            router.push('/users');
            console.log(data);
        } catch(err){
            console.log(err);
        }
    }
    return (
        <div>
            <form className="flex gap-4 flex-col max-w-sm" onSubmit={handleSubmit}>
                <input type="text" placeholder="Type here" className="input w-full" name='name' required />
                <input type="email" placeholder="Type here" className="input w-full" name='email' required />
                <input type='submit' value='submit' className="btn btn-primary" />
            </form>
        </div>
    );
}