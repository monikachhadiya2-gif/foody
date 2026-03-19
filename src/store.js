// import { configureStore } from "@reduxjs/toolkit";
// import productReducer from "../src/redux/product/ProductSlice";

// export const store = configureStore({
//   reducer: {
//     product: productReducer,
//   },
// });

import { applyMiddleware, createStore } from "redux";
import { productReducer } from "./redux/reducers/ProductReducer";
import { thunk } from "redux-thunk";

const store = createStore(productReducer, applyMiddleware(thunk));
export default store;
