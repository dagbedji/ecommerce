// ShopContext.js
import React, { createContext, useState } from "react";
import all_product from "../Components/Assets/all_product";
console.log("all_product:", all_product)

export const ShopContext = createContext();

const ShopProvider = ({ children }) => {
    const [products] = useState(all_product);
    // Initialize cart with 0 for every product ID
    const [cartItems, setCartItems] = useState({}); 

  const addToCart = (itemId, size) => {
    // 1. Create the unique key (The "Address" in the object)
    const cartKey = `${itemId}-${size}`;

    setCartItems((prev) => {
        // 2. Check if THIS specific ID+Size combo already exists
        const currentQty = prev[cartKey] || 0;
        
        return {
            ...prev,
            [cartKey]: currentQty + 1 // Add 1 to the existing quantity
        };
    });
};
    const getTotalCartItems = () =>{
        let totalItem = 0;
        for (const item in cartItems){
            if (cartItems[item]>0){
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    }
  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
        // Only subtract if the item actually exists and is > 0
        if (prev[itemId] > 0) {
            return { ...prev, [itemId]: prev[itemId] - 1 };
        }
        // Otherwise, return the cart exactly as it was
        return prev;
    });

}
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                const [id] = item.split('-')
                console.log("carmount Id", id)
                let itemInfo = all_product.find((product) => product.id === Number(id));
                console.log("itemInfo", itemInfo)
                totalAmount += itemInfo.new_price * cartItems[item];
            }
        }
        return totalAmount;
    };
    // Add addToCart to the value object
    const contextValue = {getTotalCartAmount, products, cartItems, addToCart, getTotalCartItems, removeFromCart};

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    );
};

export default ShopProvider;