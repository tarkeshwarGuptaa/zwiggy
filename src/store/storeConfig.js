import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice.js";
import restaurantReducer from "./slices/restaurantSlice.js";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    restaurants: restaurantReducer,
  },
});

export default store;
