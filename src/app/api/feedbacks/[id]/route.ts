import { feedbacks } from "../../route";

export async function GET(req: Request, {params} : {params: Promise<{id: string}>}){
    const { id } = await params;
    const data = feedbacks.find(f => f.id === Number(id));
    if(!data){
        return Response.json({status: 'fail', message: 'data not found'});
    }
    return Response.json({status: 'success', data: data});
}