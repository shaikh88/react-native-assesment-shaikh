import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ProductListingCard } from '../components/ProductListingCard';
import { StoreLogo } from '../components/StoreLogo';
import type { Product } from '../constants/productCatalog';

type ProductListingsViewProps = {
  products: readonly Product[];
  onSelectProduct: (product: Product) => void;
};

export function ProductListingsView({
  products,
  onSelectProduct,
}: ProductListingsViewProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <StoreLogo />
          <Text accessibilityRole="header" style={styles.heading}>
            PRODUCTS
          </Text>
        </View>
        <View style={styles.list}>
          {products.map((product) => (
            <ProductListingCard
              key={product.id}
              onPress={onSelectProduct}
              product={product}
            />
          ))}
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
});
