import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { useAuth } from '../context/AuthContext';

import HomeScreen from '../screens/home/HomeScreen';
import ProductDetailScreen from '../screens/product/ProductDetailScreen';
import CartScreen from '../screens/cart/CartScreen';
import WishlistScreen from '../screens/wishlist/WishlistScreen';
import OrdersScreen from '../screens/order/OrdersScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import NotificationsScreen from '../screens/notification/NotificationsScreen';
import FilterScreen from '../screens/filter/FilterScreen';
import CouponScreen from '../screens/coupon/CouponScreen';
import TrackOrderScreen from '../screens/track/TrackOrderScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import CheckoutScreen from '../screens/checkout/CheckOutScreen';
import PaymentScreen from '../screens/payment/PaymentScreen';
import ReviewScreen from '../screens/review/ReviewScreen';
import HelpScreen from '../screens/help/HelpScreen';
import PrivacyScreen from '../screens/privacy/PrivacyScreen';
import InviteScreen from '../screens/invite/InviteScreen';
// import SignInScreen from '../auth/signin/SignInScreen';
// import SignUpScreen from '../auth/signup/SignUpScreen';
// import VerifyScreen from '../auth/verify/VerifyScreen';
// import NewPasswordScreen from '../auth/newpassword/NewPasswordScreen';
import SearchScreen from '../screens/search/SearchScreen';
import ShippingAddressScreen from '../screens/shipping/ShippingAddressScreen';
import ChooseShippingScreen from '../screens/shipping/ChooseShippingScreen';
import PaymentMethodsScreen from '../screens/payment/PaymentScreen';
import PaymentSuccessScreen from '../screens/success/PaymentSuccessScreen';
import AddCardScreen from '../screens/payment/AddCardScreen';
import PasswordManagerScreen from '../screens/password/PasswordManager';

export type RootStackParamList = {
  Home: undefined;
  Filter: undefined;
  Cart: undefined;
  Notifications: undefined;
  Profile: undefined;
  ProductDetail: { id: string };
  Wishlist: undefined;
  Orders: undefined;
  Coupon: undefined;
  TrackOrder: { orderId: string };
  Settings: undefined;
  Checkout: undefined;
  Payment: undefined;
  Review: { orderId?: string };
  Help: undefined;
  Privacy: undefined;
  Invite: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Verify: { next: string; email?: string };
  NewPassword: undefined;
  Search: { navigation?: any };
  ShippingAddress: undefined;
  ChooseShipping: undefined;
  PaymentMethods: undefined;
  AddCard: undefined;
  PaymentSuccess: undefined;
  Password: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  // const { user } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      {/* {user ? ( */}
      <>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Filter" component={FilterScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Password" component={PasswordManagerScreen} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="Payment" component={PaymentScreen} />
        <Stack.Screen name="Wishlist" component={WishlistScreen} />
        <Stack.Screen name="Orders" component={OrdersScreen} />
        <Stack.Screen name="Review" component={ReviewScreen} />
        <Stack.Screen name="Coupon" component={CouponScreen} />
        <Stack.Screen name="TrackOrder" component={TrackOrderScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
        <Stack.Screen name="Privacy" component={PrivacyScreen} />
        <Stack.Screen name="Invite" component={InviteScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen
          name="ShippingAddress"
          component={ShippingAddressScreen}
        />
        <Stack.Screen name="ChooseShipping" component={ChooseShippingScreen} />
        <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
        <Stack.Screen name="AddCard" component={AddCardScreen} />
        <Stack.Screen
          name="PaymentSuccess"
          component={PaymentSuccessScreen}
          options={{ animation: 'fade' }}
        />
      </>
      {/* ) : (
        <>
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="Verify" component={VerifyScreen} />
          <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
        </>
      )} */}
    </Stack.Navigator>
  );
}
