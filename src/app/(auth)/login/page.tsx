'use client';
import Title from "@/components/others/Title";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login(){
    const router = useRouter();
    function handleClick(): void{
        const value : string | null = prompt('Enter PIN');
        // console.log(value);
        if(value === '1234'){
            // console.log(router);
            router.push('/dashboard');
        }
    }
    return(
        <section>
            <Title>Login</Title>
            <button onClick={handleClick} className="btn me-2">Dashboard</button>
            <Link href='/register' className="btn">Register here</Link>
        </section>
    );
}