import { StyleSheet, Text, TextInput, View } from 'react-native';

type ProductSearchProps = {
  query: string;
  onChangeQuery: (query: string) => void;
};

export function ProductSearch({ query, onChangeQuery }: ProductSearchProps) {
  return (
    <View style={styles.container}>
      <TextInput
        accessibilityLabel="Search products"
        onChangeText={onChangeQuery}
        placeholder="SEARCH"
        placeholderTextColor="#a5a5a5"
        returnKeyType="search"
        style={styles.input}
        value={query}
      />
      <Text accessibilityElementsHidden importantForAccessibility="no" style={styles.icon}>
        ⌕
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderColor: '#dedede',
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    height: 32,
    marginHorizontal: 24,
    paddingHorizontal: 9,
  },
  input: {
    color: '#555555',
    flex: 1,
    fontSize: 10,
    height: '100%',
    padding: 0,
  },
  icon: {
    color: '#777777',
    fontSize: 20,
    lineHeight: 22,
  },
});
