import { createSlice } from '@reduxjs/toolkit';
import productList from '../../product-list.json';
import type { Product } from '../constants/productCatalog';

type ProductsState = {
  items: Product[];
};

const initialState: ProductsState = {
  items: productList.products,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export default productsSlice.reducer;
