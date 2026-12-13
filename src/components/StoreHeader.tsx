import { StyleSheet, View } from 'react-native';
import { AccountButton } from './AccountButton';
import { CartButton } from './CartButton';
import { StoreLogo } from './StoreLogo';

type StoreHeaderProps = {
  accountAvatarUrl: string | null;
  cartCount: number;
  isAccountActive?: boolean;
  isCartActive?: boolean;
  onOpenAccount?: () => void;
  onOpenCart?: () => void;
};

export function StoreHeader({
  accountAvatarUrl,
  cartCount,
  isAccountActive = false,
  isCartActive = false,
  onOpenAccount,
  onOpenCart,
}: StoreHeaderProps) {
  return (
    <View style={styles.container}>
      <StoreLogo />
      <View style={styles.accountButton}>
        <AccountButton
          avatarUrl={accountAvatarUrl}
          disabled={isAccountActive}
          onPress={onOpenAccount}
        />
      </View>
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
  accountButton: {
    position: 'absolute',
    right: 72,
    top: 12,
  },
  cartButton: {
    position: 'absolute',
    right: 20,
    top: 12,
  },
});
