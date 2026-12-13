import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Product, ProductCatalogStatus } from '../constants/productCatalog';
import { parseProductCatalog } from './productCatalogApi';

type ProductsState = {
  items: Product[];
  status: ProductCatalogStatus;
  error: string | null;
};

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const catalogUrl = process.env.EXPO_PUBLIC_PRODUCT_CATALOG_URL;
  if (!catalogUrl) {
    throw new Error(
      'Missing EXPO_PUBLIC_PRODUCT_CATALOG_URL. Copy .env.example to .env and restart Expo.',
    );
  }

  const response = await fetch(catalogUrl);
  if (!response.ok) {
    throw new Error(`Product catalog request failed with status ${response.status}`);
  }

  const payload: unknown = await response.json();
  return parseProductCatalog(payload);
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unable to load the product catalog.';
      });
  },
});

export default productsSlice.reducer;
