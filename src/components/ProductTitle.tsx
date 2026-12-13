import { StyleSheet, Text, View } from 'react-native';

type ProductTitleProps = {
  title: string;
  price: number;
};

export function ProductTitle({ title, price }: ProductTitleProps) {
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.price}>AED {price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
  },
  title: {
    color: '#5d5d5d',
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    color: '#666666',
    fontSize: 16,
    fontWeight: '300',
    marginTop: 4,
  },
});
