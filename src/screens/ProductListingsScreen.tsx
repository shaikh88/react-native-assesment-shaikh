import { useEffect } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootStackParamList';
import { fetchProducts } from '../store/productsSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectCartCount,
  selectAccountProfile,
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
  const accountAvatarUrl = useAppSelector(selectAccountProfile)?.imageUrl ?? null;
  const productsStatus = useAppSelector(selectProductsStatus);
  const productsError = useAppSelector(selectProductsError);

  useEffect(() => {
    if (productsStatus === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsStatus]);

  return (
    <ProductListingsView
      accountAvatarUrl={accountAvatarUrl}
      cartCount={cartCount}
      error={productsError}
      onOpenAccount={() => navigation.navigate('MyAccount')}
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
