export default function Loading() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {
                [...Array(6)].map((_, index) => <div key={index} className="card bg-base-100 shadow-md">
                    <div className="card-body space-y-3">
                        <div className="skeleton h-5 w-2/3"></div>
                        <div className="skeleton h-4 w-full"></div>
                    </div>
                </div>)
            }
        </section>
    );
}