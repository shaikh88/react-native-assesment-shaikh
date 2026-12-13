import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ProductArtworkImage } from './ProductArtworkImage';
import { getProductColor, type Product } from '../constants/productCatalog';

type ProductListingCardProps = {
  product: Product;
  onPress: (product: Product) => void;
};

export function ProductListingCard({ product, onPress }: ProductListingCardProps) {
  const color = getProductColor(product, product.colorId);

  return (
    <Pressable
      accessibilityLabel={`View ${product.title} ${color.label}, AED ${product.price}`}
      accessibilityRole="button"
      onPress={() => onPress(product)}
      style={styles.card}
    >
      <View style={styles.image}>
        <ProductArtworkImage
          accessibilityLabel={`${product.title} ${color.label}`}
          height={88}
          imageUrl={product.imageUrl}
          width={84}
        />
      </View>
      <View style={styles.details}>
        <Text style={styles.title}>
          {product.title} {color.label}
        </Text>
        <Text style={styles.price}>AED {product.price}</Text>
      </View>
      <Text accessibilityElementsHidden importantForAccessibility="no" style={styles.chevron}>
        ›
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderBottomColor: '#eeeeee',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 108,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  image: {
    alignItems: 'center',
    backgroundColor: '#f3f3f5',
    height: 88,
    justifyContent: 'center',
    width: 84,
  },
  details: {
    flex: 1,
    paddingHorizontal: 14,
  },
  title: {
    color: '#555555',
    fontSize: 15,
    fontWeight: '600',
  },
  price: {
    color: '#777777',
    fontSize: 14,
    marginTop: 6,
  },
  chevron: {
    color: '#777777',
    fontSize: 28,
    paddingHorizontal: 4,
  },
});
