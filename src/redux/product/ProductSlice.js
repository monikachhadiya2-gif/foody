import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchProductsAPI,
  addProductAPI,
  updateProductAPI,
  deleteProductAPI,
} from "PRODUCT_API";

// FETCH
export const fetchProducts = createAsyncThunk("product/fetch", async () => {
  return await fetchProductsAPI();
});

// ADD
export const addProduct = createAsyncThunk("product/add", async (data) => {
  return await addProductAPI(data);
});

// UPDATE
export const updateProduct = createAsyncThunk(
  "product/update",
  async ({ id, data }) => {
    return await updateProductAPI(id, data);
  },
);

// DELETE
export const deleteProduct = createAsyncThunk("product/delete", async (id) => {
  return await deleteProductAPI(id);
});

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
      })

      // ADD
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })

      // UPDATE
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(
          (p) => p.id === action.payload.id,
        );
        state.products[index] = action.payload;
      })

      // DELETE
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;
