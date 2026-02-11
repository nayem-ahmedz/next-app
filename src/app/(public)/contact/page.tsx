import Title from "@/components/others/Title";
import Link from "next/link";

export default function Contact(){
    return(
        <section>
            <Title>Contact Section</Title>
            <p>
                <Link href='/contact/my' className="btn btn-primary me-4">My Contact</Link>
                <Link href='/contact/team' className="btn btn-accent">Team Contact</Link>
            </p>
        </section>
    );
}