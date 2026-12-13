import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductColorId } from '../constants/productCatalog';

export type CartItem = {
  productId: string;
  colorId: ProductColorId;
  size: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

type AddCartItemPayload = Omit<CartItem, 'quantity'>;
type RemoveCartItemPayload = Omit<CartItem, 'quantity'>;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<AddCartItemPayload>) {
      const existingItem = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.colorId === action.payload.colorId &&
          item.size === action.payload.size,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeItem(state, action: PayloadAction<RemoveCartItemPayload>) {
      state.items = state.items.filter(
        (item) =>
          item.productId !== action.payload.productId ||
          item.colorId !== action.payload.colorId ||
          item.size !== action.payload.size,
      );
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
