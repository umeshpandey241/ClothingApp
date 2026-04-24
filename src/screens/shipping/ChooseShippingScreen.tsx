import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import type { CheckoutNavProp } from '../../types/types';
import { useCheckout } from '../../context/CheckOutContext';
import { SHIPPING_TYPES } from '../../data/mockData';
import { useCurrency } from '../../context/CurrencyContext';

const PRIMARY = '#3D2010';
const BORDER = '#E8E0D8';
const GREY = '#888';

interface ShippingOption {
  id: string;
  icon: string;
  name: string;
  eta: string;
  price: number;
}
const SHIPPING_ICONS: Record<string, string> = {
  economy: '🚚',
  regular: '📮',
  express: '⚡',
  cargo: '📦',
  pickup: '🏠',
};

const EXTENDED_SHIPPING: ShippingOption[] = [
  ...SHIPPING_TYPES.map(item => ({
    id: item.id,
    name: item.name,
    eta: item.eta,
    price: item.price,
    icon: SHIPPING_ICONS[item.id] ?? '📦', // ✅ add icon
  })),
  {
    id: 'cargo',
    icon: '📦',
    name: 'Cargo',
    eta: '22 Aug 2025',
    price: 8,
  },
  {
    id: 'pickup',
    icon: '🏠',
    name: "Friend's House",
    eta: '2464 Royal Ln. Mesa, New Jersey 45463',
    price: 0,
  },
];

interface Props {
  navigation: CheckoutNavProp<'ChooseShipping'>;
}

export default function ChooseShippingScreen({ navigation }: Props) {
  const { selectedShippingId, setSelectedShippingId } = useCheckout();
  const [localSelected, setLocalSelected] = useState(selectedShippingId);
  const { format } = useCurrency();

  const handleApply = () => {
    setSelectedShippingId(localSelected);
    navigation.goBack();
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
        <Text style={styles.headerTitle}>Choose Shipping</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {EXTENDED_SHIPPING.map(option => {
          const selected = localSelected === option.id;
          return (
            <TouchableOpacity
              key={option.id}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
              onPress={() => setLocalSelected(option.id)}
              activeOpacity={0.8}
            >
              <View style={styles.optionInner}>
                <View style={styles.optionIcon}>
                  <Text style={{ fontSize: 20 }}>
                    {SHIPPING_ICONS[option.id] ?? '📦'}
                  </Text>
                </View>
                <View style={styles.optionText}>
                  <Text style={styles.optionName}>{option.name}</Text>
                  <Text style={styles.optionEta} numberOfLines={1}>
                    {option.id === 'pickup'
                      ? option.eta
                      : `Estimated Arrival: ${option.eta}`}
                  </Text>
                </View>
                <View style={styles.rightSection}>
                  {option.price > 0 && (
                    <Text style={styles.optionPrice}>
                      {option.price === 0 ? 'Free' : format(option.price)}
                    </Text>
                  )}
                  <RadioDot selected={selected} />
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Apply */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cta}
          activeOpacity={0.85}
          onPress={handleApply}
        >
          <Text style={styles.ctaText}>Apply</Text>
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
  optionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  optionCardSelected: { borderColor: PRIMARY },
  optionInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F0EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: { flex: 1 },
  optionName: { fontSize: 13, fontWeight: '700', color: '#1A1A1A' },
  optionEta: { fontSize: 11, color: GREY, marginTop: 2 },
  rightSection: { alignItems: 'flex-end', gap: 4 },
  optionPrice: { fontSize: 12, fontWeight: '600', color: PRIMARY },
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
