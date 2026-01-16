'use client';

import { CartContext } from "@/contexts/CartProvider";
import { useContext, useState } from "react";

export default function AddToCart({foodId}: {foodId: number}) {
    const [selected, setSelected] = useState(false);
    const context = useContext(CartContext);
    if(!context) return null;
    const { addToCart } = context
    function handleClick() : void{
        addToCart(foodId);
        setSelected(true);
    }
    return (
        <button className="btn btn-primary btn-sm" onClick={handleClick} disabled={selected}>
            {
                selected ? 'Added' : 'Add to Cart'
            }
        </button>
    );
}