import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      return res.data;
    } catch {
      return rejectWithValue("Error fetching products");
    }
  }
);

const productSlice = createSlice({
  name: "products",

  initialState: {
    products: [],
    isLoading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.products = action.payload;
      state.isLoading = false;
    });

    builder.addCase(fetchProducts.rejected, (state) => {
      state.isLoading = false;
      state.error = "Error fetching";
    });
  },
});

export default productSlice.reducer;