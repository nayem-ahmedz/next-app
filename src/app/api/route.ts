export const feedbacks = [
    {
        id: 1, name: 'Nayem', message: 'very good'
    },
    {
        id: 2, name: 'Hajifa', message: 'very delecious'
    }
];
export async function GET() {
    return Response.json({ message: 'created first api in next js' });
}