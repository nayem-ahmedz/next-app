'use client';

import { CartContext } from "@/contexts/CartProvider";
import { use } from "react";

export default function Cart() {
    const context = use(CartContext);
    if (!context) return <p>Cart context not available!</p>;
    const {cart} = context;   
    return (
        <div className="py-4">
            <h2>Total in cart : {cart.length}</h2>
        </div>
    );
}