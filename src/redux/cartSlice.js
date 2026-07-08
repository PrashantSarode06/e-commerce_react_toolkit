import { createSlice } from "@reduxjs/toolkit";

export let cartSlice = createSlice({
  name: "cart",
  initialState: {count: 0,
     cartItems: localStorage.getItem("CART") ? JSON.parse(localStorage.getItem("CART")) : []
    },
  reducers: {
    addToCart: (state, action) => {
      state.cartItems = [action.payload, ...state.cartItems];
     localStorage.setItem("CART",JSON.stringify(state.cartItems))
    },
    deleteCart: (state, action) => {
      state.cartItems = state.cartItems.filter((obj) => obj.id != action.payload);
        localStorage.setItem("CART",JSON.stringify(state.cartItems))
    },
     changeQty: (state, action) => {
     let {id,finalQty} = action.payload;
     state.cartItems = state.cartItems.filter((obj) => {
      if(obj.id == id){
        obj['qty'] = finalQty;
      }
      return obj
     })
     localStorage.setItem("CART",JSON.stringify(state.cartItems))
    }
  }
}); 

export const {addToCart, deleteCart,changeQty} = cartSlice.actions;
export default cartSlice.reducer;

