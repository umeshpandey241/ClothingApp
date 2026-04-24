import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import type { CheckoutNavProp } from '../../types/types';
import { useCheckout } from '../../context/CheckOutContext';
import { ADDRESSES, SHIPPING_TYPES, ORDERS } from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';

const PRIMARY = '#3D2010';
const ACCENT = '#F5F0EB';
const BORDER = '#E8E0D8';
const GREY = '#888';

interface Props {
  navigation: CheckoutNavProp<'Checkout'>;
}

export default function CheckoutScreen({ navigation }: Props) {
  const { selectedAddressId, selectedShippingId } = useCheckout();
  const { format } = useCurrency();
  const address = ADDRESSES.find(a => a.id === selectedAddressId)!;
  const shipping = SHIPPING_TYPES.find(s => s.id === selectedShippingId)!;
  const orders = ORDERS.filter(o => o.status === 'active');

  const subtotal = orders.reduce((acc, o) => acc + o.price * o.qty, 0);
  const total = subtotal + shipping.price;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Shipping Address */}
        <SectionCard>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Shipping Address</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('ShippingAddress')}
            >
              <Text style={styles.changeText}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.addressRow}>
            <View style={styles.locationDot}>
              <Text style={{ fontSize: 14 }}>📍</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.addressLabel}>{address.label}</Text>
              <Text style={styles.addressLine}>
                {address.line1}, {address.line2}
              </Text>
            </View>
          </View>
        </SectionCard>

        {/* Choose Shipping Type */}
        <SectionCard>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Choose Shipping Type</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('ChooseShipping')}
            >
              <Text style={styles.changeText}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.shippingRow}>
            <View style={styles.shippingIcon}>
              <Text style={{ fontSize: 18 }}>🚚</Text>
            </View>
            <View>
              <Text style={styles.shippingName}>{shipping.name}</Text>
              <Text style={styles.shippingEta}>
                Estimated Arrival: {shipping.eta}
              </Text>
            </View>
          </View>
        </SectionCard>

        {/* Order List */}
        <SectionCard>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>
            Order List
          </Text>
          {orders.map((order, idx) => (
            <View
              key={order.id}
              style={[
                styles.orderItem,
                idx < orders.length - 1 && styles.orderItemBorder,
              ]}
            >
              <Image
                source={{ uri: order.image }}
                style={styles.orderImage}
                resizeMode="cover"
              />
              <View style={styles.orderDetails}>
                <Text style={styles.orderName}>{order.name}</Text>
                <Text style={styles.orderMeta}>
                  Size : {order.size} · Qty : {order.qty}
                </Text>
                <Text style={styles.orderPrice}>
                  {format(order.price * order.qty)}
                </Text>
              </View>
            </View>
          ))}
        </SectionCard>

        {/* Price Summary */}
        <SectionCard>
          <PriceLine label="Subtotal" value={format(subtotal)} />
          <PriceLine label="Shipping" value={format(shipping.price)} />
          <View style={styles.divider} />
          <PriceLine label="Total" value={format(total)} bold />
        </SectionCard>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cta}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('PaymentMethods')}
        >
          <Text style={styles.ctaText}>Continue to Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SectionCard({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

function PriceLine({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <View style={styles.priceLine}>
      <Text style={[styles.priceLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.priceValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F3EF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#1A1A1A' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  scroll: { padding: 16, gap: 12 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A' },
  changeText: { fontSize: 12, fontWeight: '700', color: PRIMARY },
  addressRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  locationDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressLabel: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
  addressLine: { fontSize: 12, color: GREY, marginTop: 2 },
  shippingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  shippingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shippingName: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
  shippingEta: { fontSize: 11, color: GREY, marginTop: 2 },
  orderItem: { flexDirection: 'row', gap: 12, paddingVertical: 10 },
  orderItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  orderImage: {
    width: 64,
    height: 72,
    borderRadius: 10,
    backgroundColor: '#eee',
  },
  orderDetails: { flex: 1, justifyContent: 'center' },
  orderName: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
  orderMeta: { fontSize: 11, color: GREY, marginTop: 3 },
  orderPrice: { fontSize: 13, fontWeight: '700', color: PRIMARY, marginTop: 4 },
  priceLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  priceLabel: { fontSize: 13, color: GREY },
  priceValue: { fontSize: 13, color: '#1A1A1A' },
  bold: { fontWeight: '700', color: '#1A1A1A' },
  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },
  cta: {
    backgroundColor: PRIMARY,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
