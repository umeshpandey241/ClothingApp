import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  // Image,
  StyleSheet,
  // Alert,
  TextInput,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation';
import { PRODUCTS } from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';
import { PageHeader } from '../../components/PageHeader';
import { BottomNavBar } from '../../components/BottomNavBar';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
  isTablet,
} from '../../theme/theme';
import type { Product } from '../../types/types';
import { CartItem } from './CartItem';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface CartEntry {
  product: Product;
  qty: number;
  size: string;
}

const DELIVERY_FEE = 25;
const PROMO_DISCOUNT = 35;
const VALID_CODE = 'SAVE35';

const INITIAL_CART: CartEntry[] = PRODUCTS.filter(p => p.isFavorite)
  .slice(0, 4)
  .map(p => ({ product: p, qty: 1, size: 'XL' }));

export default function CartScreen() {
  const navigation = useNavigation<Nav>();
  const { format } = useCurrency();
  const [cart, setCart] = useState<CartEntry[]>(INITIAL_CART);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const subtotal = cart.reduce((s, e) => s + e.product.price * e.qty, 0);
  const discount = promoApplied ? PROMO_DISCOUNT : 0;
  const total = subtotal + DELIVERY_FEE - discount;
  const isEmpty = cart.length === 0;

  const promoCodeRef = useRef('');

  const updateQty = (id: string, qty: number) =>
    setCart(prev => prev.map(e => (e.product.id === id ? { ...e, qty } : e)));

  // const removeItem = (id: string) => {
  //   Alert.alert(
  //     'Remove item?',
  //     'Are you sure you want to remove this item from your cart?',
  //     [
  //       { text: 'Cancel', style: 'cancel' },
  //       {
  //         text: 'Remove',
  //         style: 'destructive',
  //         onPress: () => setCart(prev => prev.filter(e => e.product.id !== id)),
  //       },
  //     ],
  //   );
  // };

  const handlePromoChange = (v: string) => {
    // FIX 2: strip invisible/non-alphanumeric chars that some keyboards inject
    const sanitized = v.replace(/[^a-zA-Z0-9]/g, '');
    promoCodeRef.current = sanitized;
    setPromoCode(sanitized);
    setPromoError('');
    // Reset applied state if user edits after a successful apply
    if (promoApplied) setPromoApplied(false);
  };

  const applyPromo = () => {
    // FIX 3: read from ref (never stale) and normalize before comparing
    const normalized = promoCodeRef.current.trim().toUpperCase();
    if (normalized === VALID_CODE) {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      // FIX 4: show the exact code that failed so user can see what was compared
      setPromoError(
        normalized
          ? `"${normalized}" is not valid. Try SAVE35.`
          : 'Please enter a promo code.',
      );
    }
  };

  const removePromo = () => {
    setPromoApplied(false);
    setPromoCode('');
    setPromoError('');
    promoCodeRef.current = '';
  };

  return (
    <View style={cs.page}>
      <PageHeader
        title={`My Cart (${cart.length})`}
        rightIcon={
          !isEmpty ? (
            <TouchableOpacity
              onPress={() => navigation.navigate('Coupon')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialCommunityIcons
                name="ticket-percent-outline"
                size={isTablet ? 26 : 22}
                color={Colors.primary}
              />
            </TouchableOpacity>
          ) : undefined
        }
      />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Empty state ── */}
        {isEmpty ? (
          <View style={cs.empty}>
            <MaterialCommunityIcons
              name="cart-outline"
              size={80}
              color={Colors.accentLight}
            />
            <Text style={cs.emptyTitle}>Your cart is empty</Text>
            <Text style={cs.emptySub}>
              Add items from the home screen to get started
            </Text>
            <TouchableOpacity
              style={cs.shopBtn}
              onPress={() => navigation.navigate('Home')}
              activeOpacity={0.85}
            >
              <Text style={cs.shopBtnText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* ── Cart items ── */}

            <View style={{ flex: 1 }}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: APP_PADDING }}
              >
                {cart.map((entry, index) => (
                  <CartItem
                    key={entry.product.id}
                    entry={entry}
                    isFirstCard={index === 0} // ← triggers the auto-peek on first card only
                    onUpdateQty={updateQty}
                    onRemove={id =>
                      setCart(prev => prev.filter(e => e.product.id !== id))
                    }
                    formatPrice={format}
                  />
                ))}

                {/* After the cart items map, add this inside the <> fragment */}

                {/* ── You Might Also Like ── */}
                {cart.length > 0 && (
                  <View style={cs.recoSection}>
                    <Text style={cs.recoTitle}>You Might Also Like</Text>
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={cs.recoList}
                    >
                      {PRODUCTS.filter(
                        p => !cart.some(e => e.product.id === p.id),
                      )
                        .slice(0, 6)
                        .map(product => (
                          <TouchableOpacity
                            key={product.id}
                            style={cs.recoCard}
                            activeOpacity={0.85}
                            onPress={() =>
                              navigation.navigate('ProductDetail', {
                                productId: product.id,
                              })
                            }
                          >
                            {/* Replace with your Image component if needed */}
                            <View style={cs.recoImgPlaceholder}>
                              <MaterialCommunityIcons
                                name="tshirt-crew-outline"
                                size={32}
                                color={Colors.textMuted}
                              />
                            </View>
                            <Text style={cs.recoName} numberOfLines={2}>
                              {product.name}
                            </Text>
                            <Text style={cs.recoPrice}>
                              {format(product.price)}
                            </Text>
                            <TouchableOpacity
                              style={cs.recoAddBtn}
                              onPress={() =>
                                setCart(prev =>
                                  prev.some(e => e.product.id === product.id)
                                    ? prev
                                    : [
                                        ...prev,
                                        { product, qty: 1, size: 'XL' },
                                      ],
                                )
                              }
                            >
                              <MaterialCommunityIcons
                                name="plus"
                                size={14}
                                color={Colors.white}
                              />
                              <Text style={cs.recoAddText}>Add</Text>
                            </TouchableOpacity>
                          </TouchableOpacity>
                        ))}
                    </ScrollView>
                  </View>
                )}
              </ScrollView>
            </View>
          </>
        )}
      </ScrollView>

      <View style={cs.stickySection}>
        {/* ── Promo code ── */}
        <View style={cs.promoWrap}>
          <View style={cs.promoRow}>
            <MaterialCommunityIcons
              name="tag-outline"
              size={18}
              color={Colors.textMuted}
              style={cs.promoIcon}
            />
            <TextInput
              style={cs.promoInput}
              placeholder="Promo code (try SAVE35)"
              placeholderTextColor={Colors.textMuted}
              value={promoCode}
              onChangeText={handlePromoChange}
              // FIX 5: remove autoCapitalize="characters" — it causes invisible
              // formatting chars on some Android keyboards; we handle casing ourselves
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={applyPromo}
            />

            <TouchableOpacity
              style={[cs.promoBtn, promoApplied && cs.promoBtnApplied]}
              onPress={promoApplied ? removePromo : applyPromo}
              activeOpacity={0.8}
            >
              <Text style={cs.promoBtnText}>
                {promoApplied ? 'Remove' : 'Apply'}
              </Text>
            </TouchableOpacity>
          </View>
          {promoApplied && (
            <View style={cs.promoSuccess}>
              <MaterialCommunityIcons
                name="check-circle"
                size={14}
                color="#22c55e"
              />
              <Text style={cs.promoSuccessText}>
                SAVE35 applied — {format(PROMO_DISCOUNT)} off!
              </Text>
            </View>
          )}
          {!!promoError && <Text style={cs.promoErrorText}>{promoError}</Text>}
        </View>

        {/* ── Order summary ── */}
        <View style={cs.summaryCard}>
          <Text style={cs.summaryTitle}>Order Summary</Text>

          <View style={cs.summaryRow}>
            <Text style={cs.summaryLabel}>Sub-Total</Text>
            <Text style={cs.summaryValue}>{format(subtotal)}</Text>
          </View>
          <View style={cs.summaryRow}>
            <Text style={cs.summaryLabel}>Delivery Fee</Text>
            <Text style={cs.summaryValue}>{format(DELIVERY_FEE)}</Text>
          </View>
          {promoApplied && (
            <View style={cs.summaryRow}>
              <Text style={cs.summaryLabel}>Discount (SAVE35)</Text>
              <Text style={[cs.summaryValue, { color: Colors.danger }]}>
                -{format(discount)}
              </Text>
            </View>
          )}

          <View style={cs.summaryDivider} />

          <View style={cs.summaryRow}>
            <Text style={cs.summaryLabelBold}>Total</Text>
            <Text style={cs.summaryTotal}>{format(total)}</Text>
          </View>
        </View>
      </View>

      {/* ── Sticky Checkout Footer ── */}
      {!isEmpty && (
        <View style={cs.footer}>
          <View style={cs.footerLeft}>
            <Text style={cs.footerLabel}>Total</Text>
            <Text style={cs.footerTotal}>{format(total)}</Text>
          </View>
          <TouchableOpacity
            style={cs.checkoutBtn}
            onPress={() => navigation.navigate('Checkout')}
            activeOpacity={0.87}
          >
            <MaterialCommunityIcons
              name="shopping-outline"
              size={isTablet ? 22 : 18}
              color={Colors.white}
            />
            <Text style={cs.checkoutText}>Proceed to Checkout</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={isTablet ? 20 : 16}
              color={Colors.white}
            />
          </TouchableOpacity>
        </View>
      )}

      <BottomNavBar activeTab="Cart" />
    </View>
  );
}

const cs = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  stickySection: {
    backgroundColor: '#fff',
    padding: 16,
    paddingBottom: 0,
    borderTopWidth: 1,
    borderTopColor: '#E8E0D8',
    elevation: 10, // Android
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  // Empty state
  empty: { flex: 1, alignItems: 'center', paddingTop: 80, gap: Spacing.md },
  emptyTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  emptySub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: Spacing.xl,
  },
  shopBtn: {
    marginTop: Spacing.md,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 14,
    borderRadius: Radius.full,
    ...Shadow.button,
  },
  shopBtnText: {
    color: Colors.white,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
  },

  // Cart item
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.card,
  },
  itemImg: {
    width: isTablet ? 88 : 72,
    height: isTablet ? 98 : 80,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgWarm,
  },
  itemInfo: { flex: 1, minWidth: 0 },
  itemName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  itemSize: { fontSize: FontSize.xs, color: Colors.textMuted, marginBottom: 6 },
  itemPrice: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  itemRight: { alignItems: 'center', gap: Spacing.sm },

  // Qty stepper
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepBtn: {
    width: isTablet ? 34 : 28,
    height: isTablet ? 34 : 28,
    borderRadius: 999,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnPlus: { backgroundColor: Colors.primary },
  stepTxt: {
    fontSize: 16,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  qty: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    minWidth: 16,
    textAlign: 'center',
  },
  deleteBtn: { padding: 4 },

  // ── Recommendations ──
  recoSection: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  recoTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  recoList: {
    gap: Spacing.md,
    paddingRight: APP_PADDING,
  },
  recoCard: {
    width: isTablet ? 160 : 130,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    ...Shadow.card,
  },
  recoImgPlaceholder: {
    width: '100%',
    height: isTablet ? 120 : 100,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  recoName: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
    marginBottom: 4,
    lineHeight: 16,
  },
  recoPrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  recoAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: 6,
  },
  recoAddText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },

  // Promo
  promoWrap: { marginBottom: Spacing.md },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadow.card,
  },
  promoIcon: { marginLeft: Spacing.md },
  promoInput: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 14,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  promoBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
  },
  promoBtnApplied: { backgroundColor: Colors.danger },
  promoBtnText: {
    color: Colors.white,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
  promoSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    paddingLeft: 4,
  },
  promoSuccessText: {
    fontSize: FontSize.xs,
    color: '#22c55e',
    fontWeight: FontWeight.medium,
  },
  promoErrorText: {
    fontSize: FontSize.xs,
    color: Colors.danger,
    marginTop: 6,
    paddingLeft: 4,
  },

  // Summary card
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: 10,
    ...Shadow.card,
  },
  summaryTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: { fontSize: FontSize.sm, color: Colors.textSecondary },
  summaryValue: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },
  summaryLabelBold: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  summaryTotal: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },

  // Footer checkout bar
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: APP_PADDING,
    paddingVertical: Spacing.md,
    paddingBottom: isTablet ? Spacing.lg : Spacing.md,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.md,
    // sit above bottom nav
    marginBottom: isTablet ? 96 : 82,
  },
  footerLeft: { gap: 2 },
  footerLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  footerTotal: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  checkoutBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    paddingVertical: isTablet ? 18 : 15,
    borderRadius: Radius.full,
    ...Shadow.button,
  },
  checkoutText: {
    color: Colors.white,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
  },
});
