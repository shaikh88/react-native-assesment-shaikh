import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

type CartButtonProps = {
  itemCount: number;
  disabled?: boolean;
  onPress?: () => void;
};

export function CartButton({ itemCount, disabled = false, onPress }: CartButtonProps) {
  return (
    <Pressable
      accessibilityLabel={`Shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.button}
    >
      <Svg height={27} viewBox="0 0 24 24" width={27}>
        <Path
          d="M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3"
          fill="none"
          stroke="#222222"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.7}
        />
      </Svg>
      <View style={styles.badge}>
        <Text style={styles.count}>{itemCount > 99 ? '99+' : itemCount}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    position: 'relative',
    width: 48,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: '#d51e32',
    borderRadius: 9,
    height: 18,
    justifyContent: 'center',
    minWidth: 18,
    paddingHorizontal: 3,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  count: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
});
