import { Pressable, StyleSheet, Text } from 'react-native';

type BackToListingsButtonProps = {
  onPress: () => void;
};

export function BackToListingsButton({ onPress }: BackToListingsButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Back to product listings"
      accessibilityRole="button"
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.label}>‹ Back to products</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 8,
  },
  label: {
    color: '#555555',
    fontSize: 14,
  },
});
