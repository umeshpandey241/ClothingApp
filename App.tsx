import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation';
import { AuthProvider } from './src/context/AuthContext';
import { CurrencyProvider } from './src/context/CurrencyContext';
import { CheckoutProvider } from './src/context/CheckOutContext';
import { WishlistProvider } from './src/context/WishlistContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CurrencyProvider>
          <WishlistProvider>
            <CheckoutProvider>
              <NavigationContainer>
                <RootNavigator />
              </NavigationContainer>
            </CheckoutProvider>
          </WishlistProvider>
        </CurrencyProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
