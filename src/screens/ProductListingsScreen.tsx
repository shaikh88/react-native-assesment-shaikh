import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootStackParamList';
import { useAppSelector } from '../store/hooks';
import { selectCartCount, selectProducts } from '../store/selectors';
import { ProductListingsView } from './ProductListingsView';

type ProductListingsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ProductListings'
>;

export function ProductListingsScreen({ navigation }: ProductListingsScreenProps) {
  const products = useAppSelector(selectProducts);
  const cartCount = useAppSelector(selectCartCount);

  return (
    <ProductListingsView
      cartCount={cartCount}
      onOpenCart={() => navigation.navigate('Cart')}
      onSelectProduct={(product) =>
        navigation.navigate('ProductDetails', { productId: product.id })
      }
      products={products}
    />
  );
}
