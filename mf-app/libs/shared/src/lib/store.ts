// import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "./cartSlice";

// export const store = configureStore({
//   reducer: {
//     cart: cartReducer
//   }
// });

// import { createSlice } from "@reduxjs/toolkit";

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: { count: 0 },
//   reducers: {
//     addToCart: (state) => {
//       state.count += 1;
//     }
//   }
// });

// export const { addToCart } = cartSlice.actions;
// export default cartSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer
  }
});