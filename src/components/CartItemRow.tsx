import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CartItem } from '../store/cartSlice';
import type { Product, ProductColor } from '../constants/productCatalog';
import { ProductArtworkImage } from './ProductArtworkImage';

export type CartLine = {
  item: CartItem;
  product: Product;
  color: ProductColor;
};

type CartItemRowProps = {
  line: CartLine;
  onRemove: () => void;
};

export function CartItemRow({ line, onRemove }: CartItemRowProps) {
  const { item, product, color } = line;

  return (
    <View style={styles.row}>
      <View style={styles.image}>
        <ProductArtworkImage
          accessibilityLabel={`${product.title} ${color.label}`}
          height={84}
          imageUrl={product.imageUrl}
          width={80}
        />
      </View>
      <View style={styles.details}>
        <Text style={styles.title}>
          {product.title} {color.label}
        </Text>
        <Text style={styles.meta}>Size: {item.size}</Text>
        <Text style={styles.meta}>Qty: {item.quantity}</Text>
        <Text style={styles.price}>AED {product.price * item.quantity}</Text>
        <Pressable
          accessibilityLabel={`Remove ${product.title} ${color.label}, size ${item.size}`}
          accessibilityRole="button"
          onPress={onRemove}
          style={styles.removeButton}
        >
          <Text style={styles.removeLabel}>REMOVE</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderBottomColor: '#eeeeee',
    borderBottomWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  image: {
    alignItems: 'center',
    backgroundColor: '#f3f3f5',
    height: 96,
    justifyContent: 'center',
    width: 92,
  },
  details: {
    flex: 1,
    paddingLeft: 14,
  },
  title: {
    color: '#555555',
    fontSize: 15,
    fontWeight: '600',
  },
  meta: {
    color: '#777777',
    fontSize: 12,
    marginTop: 4,
  },
  price: {
    color: '#444444',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  removeButton: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 40,
    marginTop: 2,
  },
  removeLabel: {
    color: '#777777',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
});
