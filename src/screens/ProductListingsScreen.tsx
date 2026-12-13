import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PRODUCTS } from '../constants/productCatalog';
import type { RootStackParamList } from '../navigation/RootStackParamList';
import { ProductListingsView } from './ProductListingsView';

type ProductListingsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ProductListings'
>;

export function ProductListingsScreen({ navigation }: ProductListingsScreenProps) {
  return (
    <ProductListingsView
      onSelectProduct={(product) =>
        navigation.navigate('ProductDetails', { productId: product.id })
      }
      products={PRODUCTS}
    />
  );
}
