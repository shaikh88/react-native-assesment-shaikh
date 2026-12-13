import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ProductSize } from '../constants/productCatalog';

type SizeSelectorProps = {
  sizes: readonly ProductSize[];
  selectedSize: ProductSize | null;
  onSelectSize: (size: ProductSize) => void;
};

export function SizeSelector({ sizes, selectedSize, onSelectSize }: SizeSelectorProps) {
  return (
    <View accessibilityRole="radiogroup" style={styles.row}>
      <Text style={styles.label}>Available Sizes:</Text>
      {sizes.map((size) => {
        const selected = size === selectedSize;
        return (
          <Pressable
            accessibilityLabel={`Size ${size}`}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            hitSlop={4}
            key={size}
            onPress={() => onSelectSize(size)}
            style={[styles.option, selected && styles.selectedOption]}
          >
            <Text style={[styles.optionText, selected && styles.selectedText]}>{size}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 18,
  },
  label: {
    color: '#8a8a8a',
    fontSize: 14,
    fontWeight: '300',
    marginRight: 3,
  },
  option: {
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    minHeight: 38,
    minWidth: 32,
    paddingHorizontal: 4,
  },
  selectedOption: {
    backgroundColor: '#242424',
  },
  optionText: {
    color: '#868686',
    fontSize: 15,
  },
  selectedText: {
    color: '#ffffff',
  },
});
