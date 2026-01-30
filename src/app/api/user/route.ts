import { connectDB } from "@/app/lib/db"
import { revalidatePath } from "next/cache";

const usersCol = connectDB('users');

export async function GET() {
    const cursor = usersCol.find({});
    const allValues = await cursor.toArray();
    return Response.json({ status: 'success', users: allValues });
}

export async function POST(req: Request) {
    let res;
    try {
        res = await req.json();
    } catch (err) {
        return Response.json({ status: 'fail', message: 'No body is provided / invalid json' });
    }
    if (typeof res.name !== 'string' || typeof res.email !== 'string') {
        return Response.json({ status: 'fail', message: 'provide body / invalid json data' });
    }
    const result = await usersCol.insertOne(res);
    revalidatePath('/users');
    return Response.json({ status: 'success', data: result }, {status: 201});
}