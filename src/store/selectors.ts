import type { Product } from '../constants/productCatalog';
import type { AccountProfile } from '../constants/accountProfile';
import type { RootState } from './store';

export const selectAccountProfile = (state: RootState): AccountProfile | null =>
  state.account.profile;
export const selectAccountStatus = (state: RootState) => state.account.status;
export const selectAccountError = (state: RootState) => state.account.error;

export const selectProducts = (state: RootState): Product[] => state.products.items;
export const selectProductsStatus = (state: RootState) => state.products.status;
export const selectProductsError = (state: RootState) => state.products.error;

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartCount = (state: RootState): number =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
