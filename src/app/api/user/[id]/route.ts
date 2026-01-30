import { connectDB } from "@/app/lib/db";
import { ObjectId } from "mongodb";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (id.length !== 24) {
        return Response.json({ status: 'fail', message: 'id must be 24 chars' });
    }
    try {
        const usersCol = connectDB('users');
        const query = { _id: new ObjectId(id) };
        const user = await usersCol.findOne(query);
        if (!user) {
            return Response.json({ success: 'true', message: 'user not found' });
        }
        return Response.json({ status: 'success', user });
    } catch(err){
        return Response.json({success: 'false', message: 'server error'});
    }
}