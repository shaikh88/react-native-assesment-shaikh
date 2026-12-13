import { Pressable, StyleSheet, Text } from 'react-native';

type BackButtonProps = {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
};

export function BackButton({ label, accessibilityLabel, onPress }: BackButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.label}>‹ {label}</Text>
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
