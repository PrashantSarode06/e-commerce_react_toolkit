import { configureStore } from "@reduxjs/toolkit";
import  countSlice  from "./countSlice";
import  cartSlice  from "./cartSlice";

export let store = configureStore({
    reducer: {
        counterStore: countSlice,
        cartStore: cartSlice
    }
})