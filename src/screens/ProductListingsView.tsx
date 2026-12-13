import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ProductListingCard } from '../components/ProductListingCard';
import { StoreHeader } from '../components/StoreHeader';
import type { Product, ProductCatalogStatus } from '../constants/productCatalog';

type ProductListingsViewProps = {
  accountAvatarUrl: string | null;
  cartCount: number;
  error: string | null;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onRetry: () => void;
  products: readonly Product[];
  status: ProductCatalogStatus;
  onSelectProduct: (product: Product) => void;
};

export function ProductListingsView({
  accountAvatarUrl,
  cartCount,
  error,
  onOpenAccount,
  onOpenCart,
  onRetry,
  products,
  status,
  onSelectProduct,
}: ProductListingsViewProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <StoreHeader
            accountAvatarUrl={accountAvatarUrl}
            cartCount={cartCount}
            onOpenAccount={onOpenAccount}
            onOpenCart={onOpenCart}
          />
          <Text accessibilityRole="header" style={styles.heading}>
            PRODUCTS
          </Text>
        </View>
        <View style={styles.list}>
          {status === 'failed' ? (
            <View style={styles.message}>
              <Text accessibilityRole="alert" style={styles.messageText}>
                {error ?? 'Unable to load the product catalog.'}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={onRetry}
                style={styles.retryButton}
              >
                <Text style={styles.retryLabel}>TRY AGAIN</Text>
              </Pressable>
            </View>
          ) : status === 'succeeded' ? (
            products.map((product) => (
              <ProductListingCard
                key={product.id}
                onPress={onSelectProduct}
                product={product}
              />
            ))
          ) : (
            <View accessibilityRole="progressbar" style={styles.message}>
              <ActivityIndicator color="#444444" />
              <Text style={styles.messageText}>Loading products...</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  scrollContent: {
    alignSelf: 'center',
    maxWidth: 480,
    paddingBottom: 24,
    width: '100%',
  },
  header: {
    paddingHorizontal: 20,
  },
  heading: {
    color: '#5e5e5e',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  list: {
    borderTopColor: '#eeeeee',
    borderTopWidth: 1,
  },
  message: {
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  messageText: {
    color: '#777777',
    fontSize: 14,
    textAlign: 'center',
  },
  retryButton: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  retryLabel: {
    color: '#333333',
    fontSize: 12,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
