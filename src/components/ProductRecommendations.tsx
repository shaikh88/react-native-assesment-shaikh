import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TigerShirtArtwork } from '../assets/TigerShirtArtwork';
import type { Product } from '../constants/productCatalog';
import type { ColorOption } from './ColorSelector';

type ProductRecommendationsProps = {
  products: readonly Product[];
  colors: readonly ColorOption[];
  searchQuery: string;
  selectedProductId: string;
  onSelectProduct: (product: Product) => void;
};

export function ProductRecommendations({
  products,
  colors,
  searchQuery,
  selectedProductId,
  onSelectProduct,
}: ProductRecommendationsProps) {
  return (
    <View>
      <View style={styles.divider} />
      <Text accessibilityRole="header" style={styles.heading}>
        SEE MORE PRODUCTS
      </Text>
      {products.length > 0 ? (
        <ScrollView
          contentContainerStyle={styles.list}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {products.map((product) => {
            const color = colors.find((item) => item.id === product.colorId);
            if (!color) return null;
            const selected = selectedProductId === product.id;
            return (
              <Pressable
                accessibilityLabel={`${product.title} ${color.label}, AED ${product.price}`}
                accessibilityRole="button"
                key={product.id}
                onPress={() => onSelectProduct(product)}
                style={[styles.card, selected && styles.selectedCard]}
              >
                <TigerShirtArtwork color={color.value} height={65} width={62} />
              </Pressable>
            );
          })}
        </ScrollView>
      ) : (
        <Text style={styles.emptyMessage}>
          {searchQuery.trim()
            ? `No products match “${searchQuery.trim()}”.`
            : 'No more products to show.'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  divider: {
    backgroundColor: '#eeeeee',
    height: 1,
    marginTop: 19,
  },
  heading: {
    color: '#5e5e5e',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 18,
  },
  list: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 3,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#f5f5f6',
    borderColor: 'transparent',
    borderRadius: 4,
    borderWidth: 1,
    height: 72,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 72,
  },
  selectedCard: {
    borderColor: '#333333',
  },
  emptyMessage: {
    color: '#858585',
    fontSize: 12,
    paddingVertical: 12,
  },
});
