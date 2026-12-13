import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ProductColorId } from '../constants/productCatalog';

export type ColorOption = {
  id: ProductColorId;
  label: string;
  value: string;
};

type ColorSelectorProps = {
  colors: readonly ColorOption[];
  selectedColorId: ProductColorId;
  onSelectColor: (colorId: ProductColorId) => void;
};

export function ColorSelector({
  colors,
  selectedColorId,
  onSelectColor,
}: ColorSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Colors:</Text>
      <View accessibilityRole="radiogroup" style={styles.row}>
        {colors.map((color) => {
          const selected = color.id === selectedColorId;
          return (
            <Pressable
              accessibilityLabel={`${color.label} color`}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              hitSlop={6}
              key={color.id}
              onPress={() => onSelectColor(color.id)}
              style={styles.touchTarget}
            >
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: color.value },
                  color.id === 'white' && styles.whiteSwatch,
                  selected && styles.selectedSwatch,
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  label: {
    color: '#8a8a8a',
    fontSize: 16,
    fontWeight: '300',
    marginBottom: 2,
  },
  row: {
    flexDirection: 'row',
    marginLeft: -6,
  },
  touchTarget: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 44,
  },
  swatch: {
    borderColor: 'transparent',
    borderRadius: 4,
    borderWidth: 2,
    height: 32,
    width: 32,
  },
  whiteSwatch: {
    borderColor: '#dddddd',
    borderWidth: 1,
  },
  selectedSwatch: {
    borderColor: '#777777',
    borderWidth: 2,
  },
});
