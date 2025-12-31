export default function Title({children} : { children: React.ReactNode }){
    return(
        <div className="bg-gray-300 my-4 p-4 text-2xl">
            <h2>
                {
                    children
                }
            </h2>
        </div>
    );
}