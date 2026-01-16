'use client';
import { createContext, useState } from "react";

export const CartContext = createContext<contextValues | null>(null);

type contextValues = {
    cart: number[];
    addToCart: (id: number) => void;
}

export default function CartProvider({children} : {children: React.ReactNode}) {
    const [cart, setCart] = useState<number[]>([]);
    function addToCart(id: number){
        setCart([...cart, id]);
    }
    return (
        <CartContext value={{cart, addToCart}}>
            { children }
        </CartContext>
    );
}