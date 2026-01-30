import { feedbacks } from "../route";

export async function GET(req: Request){
    return Response.json({status: 'success', data: feedbacks});
}

export async function POST(request: Request) {
    let res;
    try{
        res = await request.json(); // used try catch to avoid server crash, because next js api will crash if no body is provided
    } catch(err){
        return Response.json({status: 'fail', message: 'No body is provided / invalid json'});
    }
    if(typeof res.name !== 'string' || typeof res.message !== 'string'){
        return Response.json({status: 'fail', message: 'provide name and message'});
    }
    const newFeedback = {
        id: feedbacks.length + 1, name: res.name, message: res.message
    };
    feedbacks.push(newFeedback);
    return Response.json({status: 'success', message: 'Data is added succesfully', data: feedbacks}, {status: 201});
}