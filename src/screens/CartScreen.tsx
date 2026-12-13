import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { removeItem } from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectAccountProfile,
  selectCartCount,
  selectCartItems,
  selectProducts,
} from '../store/selectors';
import { getProductColor } from '../constants/productCatalog';
import type { RootStackParamList } from '../navigation/RootStackParamList';
import type { CartLine } from '../components/CartItemRow';
import { CartView } from './CartView';

type CartScreenProps = NativeStackScreenProps<RootStackParamList, 'Cart'>;

export function CartScreen({ navigation }: CartScreenProps) {
  const cartItems = useAppSelector(selectCartItems);
  const cartCount = useAppSelector(selectCartCount);
  const accountAvatarUrl = useAppSelector(selectAccountProfile)?.imageUrl ?? null;
  const products = useAppSelector(selectProducts);
  const dispatch = useAppDispatch();

  const lines: CartLine[] = cartItems.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) {
      throw new Error(`Product not found in cart: ${item.productId}`);
    }

    return {
      item,
      product,
      color: getProductColor(product, item.colorId),
    };
  });
  const total = lines.reduce(
    (sum, line) => sum + line.product.price * line.item.quantity,
    0,
  );

  return (
    <CartView
      accountAvatarUrl={accountAvatarUrl}
      cartCount={cartCount}
      lines={lines}
      onOpenAccount={() => navigation.navigate('MyAccount')}
      onContinueShopping={() => navigation.navigate('ProductListings')}
      onRemoveItem={(item) =>
        dispatch(
          removeItem({
            productId: item.productId,
            colorId: item.colorId,
            size: item.size,
          }),
        )
      }
      total={total}
    />
  );
}
