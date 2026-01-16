import Link from "next/link";

export default function NotFound(){
    return(
        <section className="min-h-screen flex flex-col justify-center items-center gap-4">
            <h2 className="text-2xl">404 Page Not Found</h2>
            <Link href='/' className="btn btn-secondary">Home</Link>
        </section>
    );
}