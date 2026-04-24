import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  // Alert,
} from 'react-native';
import type { CheckoutNavProp } from '../../types/types';
import { useCheckout } from '../../context/CheckOutContext';
import { DEMO_CARDS, maskCardNumber } from '../../data/mockData';

const PRIMARY = '#3D2010';
const BORDER = '#E8E0D8';
const GREY = '#888';

interface Props {
  navigation: CheckoutNavProp<'PaymentMethods'>;
}

type PaymentOption = 'card' | 'paypal' | 'apple' | 'google';

export default function PaymentMethodsScreen({ navigation }: Props) {
  const { selectedPaymentMethod, setSelectedPaymentMethod, savedCardId } =
    useCheckout();

  const savedCard = DEMO_CARDS.find(c => c.id === savedCardId);

  const handleConfirm = () => {
    navigation.navigate('PaymentSuccess');
  };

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
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Credit & Debit Card section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Credit & Debit Card</Text>

          {/* Saved card row */}
          {savedCard && (
            <TouchableOpacity
              style={[
                styles.paymentRow,
                selectedPaymentMethod === 'card' && styles.paymentRowSelected,
              ]}
              onPress={() => setSelectedPaymentMethod('card')}
              activeOpacity={0.8}
            >
              <View style={styles.cardIconBox}>
                <Text style={{ fontSize: 18 }}>💳</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.paymentLabel}>
                  {maskCardNumber(savedCard.number)}
                </Text>
                <Text style={styles.paymentSub}>
                  Expires {savedCard.expiry}
                </Text>
              </View>
              <RadioDot selected={selectedPaymentMethod === 'card'} />
            </TouchableOpacity>
          )}

          {/* Add Card row */}
          <TouchableOpacity
            style={styles.addCardRow}
            onPress={() => navigation.navigate('AddCard')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconBox}>
              <Text style={{ fontSize: 18 }}>💳</Text>
            </View>
            <Text style={styles.addCardText}>Add Card</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* More Payment Options */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>More Payment Options</Text>

          {[
            {
              id: 'paypal' as PaymentOption,
              icon: '🅿️',
              label: 'Paypal',
            },
            {
              id: 'apple' as PaymentOption,
              icon: '🍎',
              label: 'Apple Pay',
            },
            {
              id: 'google' as PaymentOption,
              icon: '🔵',
              label: 'Google Pay',
            },
          ].map((opt, idx, arr) => (
            <TouchableOpacity
              key={opt.id}
              style={[
                styles.paymentRow,
                idx < arr.length - 1 && styles.paymentRowBorder,
                selectedPaymentMethod === opt.id && styles.paymentRowSelected,
              ]}
              onPress={() => setSelectedPaymentMethod(opt.id)}
              activeOpacity={0.8}
            >
              <View style={styles.cardIconBox}>
                <Text style={{ fontSize: 20 }}>{opt.icon}</Text>
              </View>
              <Text style={[styles.paymentLabel, { flex: 1 }]}>
                {opt.label}
              </Text>
              <ToggleSwitch
                active={selectedPaymentMethod === opt.id}
                onToggle={() =>
                  setSelectedPaymentMethod(
                    selectedPaymentMethod === opt.id ? 'card' : opt.id,
                  )
                }
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cta}
          activeOpacity={0.85}
          onPress={handleConfirm}
        >
          <Text style={styles.ctaText}>Confirm Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
      {selected && <View style={styles.radioInner} />}
    </View>
  );
}

function ToggleSwitch({
  active,
  onToggle,
}: {
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.toggle, active && styles.toggleActive]}
      onPress={onToggle}
      activeOpacity={0.85}
    >
      <View style={[styles.toggleThumb, active && styles.toggleThumbActive]} />
    </TouchableOpacity>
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
    gap: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderRadius: 12,
    paddingHorizontal: 4,
  },
  paymentRowSelected: {
    backgroundColor: '#FBF6F1',
  },
  paymentRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0E8E0',
  },
  cardIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F5F0EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentLabel: { fontSize: 13, fontWeight: '600', color: '#1A1A1A' },
  paymentSub: { fontSize: 11, color: GREY, marginTop: 1 },
  addCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 4,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#F0E8E0',
  },
  addCardText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  chevron: { fontSize: 22, color: '#C0B0A0' },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D0C8C0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: { borderColor: PRIMARY },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: PRIMARY,
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D0C8C0',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: { backgroundColor: PRIMARY },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
    alignSelf: 'flex-start',
  },
  toggleThumbActive: { alignSelf: 'flex-end' },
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
