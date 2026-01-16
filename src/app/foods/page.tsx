import FoodCard from "@/components/cards/FoodCard";
import Cart from "@/components/ui/Cart";
import Search from "@/components/ui/Search";
import { foodCardT } from "@/types/foodCardT";

async function getFoods(search?: string) {
    const res = await fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`);
    const data = await res.json();
    return data.foods || [];
}

export default async function Foods({searchParams} : {searchParams: {search?: string}}) {
    // const response = await fetch('https://taxi-kitchen-api.vercel.app/api/v1/foods/random');
    // const data = await response.json();
    // console.log(data.foods.length);
    const searchParam = await searchParams;
    const { search = '' } = searchParam;
    const foods: foodCardT[] = await getFoods(search);
    return (
        <section>
            <h2>Total Foods: {foods.length}</h2>
            <Search />
            <section className="flex flex-col md:flex-row gap-4">
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {
                        foods.map(food => <FoodCard food={food} key={food.id} />)
                    }
                </section>
                <section className="min-w-xs border rounded-lg p-4">
                    <h2>Cart</h2> <hr />
                    <Cart />
                </section>
            </section>
        </section>
    );
}