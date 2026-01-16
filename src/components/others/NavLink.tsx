'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

interface PropsType {
    href: string;
    children: React.ReactNode
}

export default function NavLink({ href, children }: PropsType) {
    const pathName = usePathname();
    // if(pathName.startsWith(href)) console.log(pathName, href)
    // if(pathName === href) console.log(pathName, href) // best
    return (
        <Link href={href} className={`${pathName === href && 'bg-gray-300'}`}> {children} </Link>
    );
}