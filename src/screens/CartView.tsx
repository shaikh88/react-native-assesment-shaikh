import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { CartItem } from '../store/cartSlice';
import { BackButton } from '../components/BackButton';
import { CartItemRow, type CartLine } from '../components/CartItemRow';
import { StoreHeader } from '../components/StoreHeader';

type CartViewProps = {
  accountAvatarUrl: string | null;
  cartCount: number;
  lines: readonly CartLine[];
  total: number;
  onOpenAccount: () => void;
  onContinueShopping: () => void;
  onRemoveItem: (item: CartItem) => void;
};

export function CartView({
  accountAvatarUrl,
  cartCount,
  lines,
  total,
  onOpenAccount,
  onContinueShopping,
  onRemoveItem,
}: CartViewProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <StoreHeader
            accountAvatarUrl={accountAvatarUrl}
            cartCount={cartCount}
            isCartActive
            onOpenAccount={onOpenAccount}
          />
          <View style={styles.headingRow}>
            <BackButton
              accessibilityLabel="Continue shopping"
              label="Continue shopping"
              onPress={onContinueShopping}
            />
            <Text accessibilityRole="header" style={styles.heading}>
              YOUR BAG
            </Text>
          </View>
          {lines.length > 0 ? (
            <>
              {lines.map((line) => (
                <CartItemRow
                  key={`${line.item.productId}-${line.item.colorId}-${line.item.size}`}
                  line={line}
                  onRemove={() => onRemoveItem(line.item)}
                />
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>TOTAL</Text>
                <Text style={styles.totalValue}>AED {total}</Text>
              </View>
            </>
          ) : (
            <Text style={styles.emptyMessage}>Your bag is empty.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    alignSelf: 'center',
    maxWidth: 480,
    paddingBottom: 24,
    width: '100%',
  },
  headingRow: {
    marginHorizontal: 20,
  },
  heading: {
    color: '#555555',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 4,
  },
  emptyMessage: {
    color: '#777777',
    fontSize: 15,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  totalRow: {
    alignItems: 'center',
    borderTopColor: '#eeeeee',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 18,
    paddingTop: 16,
  },
  totalLabel: {
    color: '#555555',
    fontSize: 13,
    fontWeight: '700',
  },
  totalValue: {
    color: '#444444',
    fontSize: 15,
    fontWeight: '700',
  },
});
