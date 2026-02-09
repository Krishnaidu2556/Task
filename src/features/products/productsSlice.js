import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch products from DummyJSON
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch("https://dummyjson.com/products?limit=30");
    const data = await response.json();
    return data.products; // array of products
  }
);

// Add product locally
export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product) => product
);

// Update product (API if ID <=30, otherwise local)
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, data }) => {
    if (id <= 30) {
      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const updated = await response.json();
      return updated;
    } else {
      // local update
      return { id, ...data };
    }
  }
);

// Delete product (API if ID <=30, otherwise local)
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    if (id <= 30) {
      await fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" });
      return id;
    } else {
      return id; // local delete
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Fetch
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    // Add
    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.items.push(action.payload);
    });

    // Update
    builder.addCase(updateProduct.fulfilled, (state, action) => {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    });

    // Delete
    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    });
  },
});

export default productsSlice.reducer;
