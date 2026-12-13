import { Pressable, StyleSheet, Text } from 'react-native';
import type { ProductSize } from '../constants/productCatalog';

type AddToBagButtonProps = {
  selectedSize: ProductSize | null;
  isAdded: boolean;
  bagCount: number;
  onPress: () => void;
};

export function AddToBagButton({
  selectedSize,
  isAdded,
  bagCount,
  onPress,
}: AddToBagButtonProps) {
  const disabled = selectedSize === null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, !disabled && styles.enabledButton]}
    >
      <Text style={[styles.label, !disabled && styles.enabledLabel]}>
        {isAdded ? `ADDED TO BAG (${bagCount})` : 'ADD TO BAG'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#e5e5e5',
    borderRadius: 4,
    height: 48,
    justifyContent: 'center',
    marginTop: 13,
  },
  enabledButton: {
    backgroundColor: '#222222',
  },
  label: {
    color: '#929292',
    fontSize: 12,
    fontWeight: '600',
  },
  enabledLabel: {
    color: '#ffffff',
  },
});
