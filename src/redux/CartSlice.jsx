import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    // ✅ ADD ITEM
    addItem: (state, action) => {
      const existing = state.find(item => item.id === action.payload.id);

      if (existing) {
        existing.qty += 1;
      } else {
        state.push({ ...action.payload, qty: 1 });
      }
    },

    // ✅ REMOVE ITEM
    removeItem: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },

    // ✅ UPDATE QUANTITY
    updateQuantity: (state, action) => {
      const { id, qty } = action.payload;
      const item = state.find(item => item.id === id);

      if (item) {
        item.qty = qty;
      }
    }

  }
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
