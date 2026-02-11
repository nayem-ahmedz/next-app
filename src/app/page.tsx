import NextAuth from "@/components/auth/NextAuth";

interface User {
  name: string;
  age: number;
  id: number;
}
export default function Home() {
  return (
    <section>
      <NextAuth />
    </section>
  );
}
