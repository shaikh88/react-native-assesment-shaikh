import { addItem, removeItem } from '../cartSlice';
import cartReducer from '../cartSlice';

describe('cartSlice', () => {
  it('increments quantity when the same product, color, and size are added', () => {
    const item = { productId: 'sample-shirt-red', colorId: 'red', size: 'M' };
    const state = cartReducer(undefined, addItem(item));
    const updatedState = cartReducer(state, addItem(item));

    expect(updatedState.items).toEqual([{ ...item, quantity: 2 }]);
  });

  it('keeps different sizes and colors as separate cart lines', () => {
    const firstItem = { productId: 'sample-shirt-red', colorId: 'red', size: 'M' };
    const differentSize = { ...firstItem, size: 'S' };
    const differentColor = { ...firstItem, colorId: 'black' };
    const firstState = cartReducer(undefined, addItem(firstItem));
    const secondState = cartReducer(firstState, addItem(differentSize));
    const state = cartReducer(secondState, addItem(differentColor));

    expect(state.items).toHaveLength(3);
    expect(state.items.map((item) => item.quantity)).toEqual([1, 1, 1]);
  });

  it('removes only the matching product variant and size', () => {
    const firstItem = { productId: 'sample-shirt-red', colorId: 'red', size: 'M' };
    const secondItem = { ...firstItem, size: 'S' };
    const firstState = cartReducer(undefined, addItem(firstItem));
    const state = cartReducer(firstState, addItem(secondItem));
    const updatedState = cartReducer(state, removeItem(firstItem));

    expect(updatedState.items).toEqual([{ ...secondItem, quantity: 1 }]);
  });
});
