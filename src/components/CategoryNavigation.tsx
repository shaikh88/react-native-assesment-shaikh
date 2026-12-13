import { Pressable, StyleSheet, Text, View } from 'react-native';

type CategoryNavigationProps = {
  categories: readonly string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

export function CategoryNavigation({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryNavigationProps) {
  return (
    <View accessibilityRole="tablist" style={styles.row}>
      {categories.map((category) => {
        const selected = category === selectedCategory;
        return (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            key={category}
            onPress={() => onSelectCategory(category)}
            style={styles.tab}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{category}</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  label: {
    color: '#666666',
    fontSize: 12,
  },
  selectedLabel: {
    color: '#222222',
    fontWeight: '600',
  },
});
