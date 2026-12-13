import type { Product } from '../constants/productCatalog';
import type { RootState } from './store';

export const selectProducts = (state: RootState): Product[] => state.products.items;

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartCount = (state: RootState): number =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
