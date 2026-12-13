import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProductDetailsScreen } from '../screens/ProductDetailsScreen';
import { ProductListingsScreen } from '../screens/ProductListingsScreen';
import { CartScreen } from '../screens/CartScreen';
import { MyAccountScreen } from '../screens/MyAccountScreen';
import type { RootStackParamList } from './RootStackParamList';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen component={ProductListingsScreen} name="ProductListings" />
        <Stack.Screen component={ProductDetailsScreen} name="ProductDetails" />
        <Stack.Screen component={CartScreen} name="Cart" />
        <Stack.Screen component={MyAccountScreen} name="MyAccount" />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
