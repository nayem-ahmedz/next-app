import Link from "next/link";

async function getUsers() {
    const res = await fetch('http://localhost:3000/api/user', {
        cache: 'force-cache',
        next: { revalidate: 60 }
    });
    const data = await res.json();
    return data.users || [];
}

type User = {
    _id: string;
    name: string;
    email: string;
};

export default async function Page() {
    const users: User[] = await getUsers();
    // console.log(users);
    return (
        <div>
            <h2>Users : {users.length}</h2>
            <section className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {
                    users.map(user => <div key={user._id} className="card bg-base-100 shadow-md">
                        <div className="card-body">
                            <h3 className="text-lg font-semibold">{user.name}</h3>
                            <p className="text-sm text-base-content/70">{user.email}</p>
                        </div>
                    </div>)
                }
            </section>
            <div className="text-center mt-8">
                <Link href='/users/add' className="btn btn-primary">Add User</Link>
            </div>
        </div>
    );
}