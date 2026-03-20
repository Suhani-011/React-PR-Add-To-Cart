import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cart: [],
  },

  reducers: {

    addToCart: (state, action) => {
      const item = state.cart.find(p => p.id === action.payload.id);

      if (item) {
        item.qty += 1;
      } else {
        state.cart.push({ ...action.payload, qty: 1 });
      }
    },

    removeProduct: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },

    updateQuantity: (state, action) => {
      const { idx, value } = action.payload;

      if (state.cart[idx]) {
        state.cart[idx].qty += value;

        if (state.cart[idx].qty <= 0) {
          state.cart.splice(idx, 1);
        }
      }
    },

    clearCart: (state) => {
      state.cart = [];
    }

  }
});

export const {
  addToCart,
  removeProduct,
  updateQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;