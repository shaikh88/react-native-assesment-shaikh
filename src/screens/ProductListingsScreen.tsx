import { useEffect } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootStackParamList';
import { fetchProducts } from '../store/productsSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectCartCount,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
} from '../store/selectors';
import { ProductListingsView } from './ProductListingsView';

type ProductListingsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ProductListings'
>;

export function ProductListingsScreen({ navigation }: ProductListingsScreenProps) {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const cartCount = useAppSelector(selectCartCount);
  const productsStatus = useAppSelector(selectProductsStatus);
  const productsError = useAppSelector(selectProductsError);

  useEffect(() => {
    if (productsStatus === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsStatus]);

  return (
    <ProductListingsView
      cartCount={cartCount}
      error={productsError}
      onOpenCart={() => navigation.navigate('Cart')}
      onRetry={() => dispatch(fetchProducts())}
      onSelectProduct={(product) =>
        navigation.navigate('ProductDetails', { productId: product.id })
      }
      products={products}
      status={productsStatus}
    />
  );
}
