import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ProductArtworkImage } from './ProductArtworkImage';
import { getProductColor, type Product } from '../constants/productCatalog';

type ProductRecommendationsProps = {
  products: readonly Product[];
  searchQuery: string;
  selectedProductId: string;
  onSelectProduct: (product: Product) => void;
};

export function ProductRecommendations({
  products,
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
            const color = getProductColor(product, product.colorId);
            const selected = selectedProductId === product.id;
            return (
              <Pressable
                accessibilityLabel={`${product.title} ${color.label}, AED ${product.price}`}
                accessibilityRole="button"
                key={product.id}
                onPress={() => onSelectProduct(product)}
                style={[styles.card, selected && styles.selectedCard]}
              >
                <ProductArtworkImage
                  accessibilityLabel={`${product.title} ${color.label}`}
                  height={65}
                  imageUrl={product.imageUrl}
                  width={62}
                />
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
