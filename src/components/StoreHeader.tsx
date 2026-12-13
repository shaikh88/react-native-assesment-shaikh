import { StyleSheet, View } from 'react-native';
import { CartButton } from './CartButton';
import { StoreLogo } from './StoreLogo';

type StoreHeaderProps = {
  cartCount: number;
  isCartActive?: boolean;
  onOpenCart?: () => void;
};

export function StoreHeader({ cartCount, isCartActive = false, onOpenCart }: StoreHeaderProps) {
  return (
    <View style={styles.container}>
      <StoreLogo />
      <View style={styles.cartButton}>
        <CartButton
          disabled={isCartActive}
          itemCount={cartCount}
          onPress={onOpenCart}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    position: 'relative',
  },
  cartButton: {
    position: 'absolute',
    right: 20,
    top: 12,
  },
});
