import { createSlice } from "@reduxjs/toolkit";


const loadCart = () => {
  try {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    console.error("Error loading cart from localStorage", err);
    return [];
  }
};

const saveCart = (items) => {
  try {
    localStorage.setItem("cart", JSON.stringify(items));
  } catch (err) {
    console.error("Error saving cart to localStorage", err);
  }
};

export const CartSlice = createSlice({
    name:"cart",
    initialState:{
        items:loadCart()
    },
    reducers:{
        addToCart: (state, action) => {
            state.items.push({...action.payload});
            saveCart(state.items);
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter((i) => i.id !== action.payload.id);
            saveCart(state.items);
        },
        updateQuantity: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload.id);

            if(item){
                item.quantity = action.payload.quantity;
                saveCart(state.items);
            }
        }
    }
})

export const {addToCart, removeFromCart, updateQuantity} = CartSlice.actions;
export default CartSlice.reducer;