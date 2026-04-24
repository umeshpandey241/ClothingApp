import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import type { CheckoutNavProp } from '../../types/types';
import { useCheckout } from '../../context/CheckOutContext';
import { ADDRESSES } from '../../data/mockData';

const PRIMARY = '#3D2010';
const BORDER = '#E8E0D8';
const GREY = '#888';

interface Props {
  navigation: CheckoutNavProp<'ShippingAddress'>;
}

export default function ShippingAddressScreen({ navigation }: Props) {
  const { selectedAddressId, setSelectedAddressId } = useCheckout();
  const [localSelected, setLocalSelected] = useState(selectedAddressId);

  // Extend with a friend's address as in the UI mockup
  const allAddresses = [
    ...ADDRESSES,
    {
      id: 'friends',
      label: "Friend's House",
      line1: '2464 Royal Ln.',
      line2: 'Mesa, New Jersey 45463',
    },
  ];

  const handleApply = () => {
    setSelectedAddressId(localSelected);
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
        <Text style={styles.headerTitle}>Shipping Address</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {allAddresses.map(addr => {
          const selected = localSelected === addr.id;
          return (
            <TouchableOpacity
              key={addr.id}
              style={[
                styles.addressCard,
                selected && styles.addressCardSelected,
              ]}
              onPress={() => setLocalSelected(addr.id)}
              activeOpacity={0.8}
            >
              <View style={styles.addressCardInner}>
                <View style={styles.locationIcon}>
                  <Text style={{ fontSize: 16 }}>📍</Text>
                </View>
                <View style={styles.addressText}>
                  <Text style={styles.addressLabel}>{addr.label}</Text>
                  <Text style={styles.addressLine}>{addr.line1}</Text>
                  <Text style={styles.addressLine}>{addr.line2}</Text>
                </View>
                <RadioDot selected={selected} />
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Add New */}
        <TouchableOpacity
          style={styles.addNewBtn}
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert('Add Address', 'Address form would open here.')
          }
        >
          <Text style={styles.addNewText}>+ Add New Shipping Address</Text>
        </TouchableOpacity>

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
  addressCard: {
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
  addressCardSelected: {
    borderColor: PRIMARY,
  },
  addressCardInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  locationIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F5F0EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressText: { flex: 1 },
  addressLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 3,
  },
  addressLine: { fontSize: 12, color: GREY, lineHeight: 17 },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D0C8C0',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  radioOuterSelected: { borderColor: PRIMARY },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: PRIMARY,
  },
  addNewBtn: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C0B0A0',
    marginTop: 4,
  },
  addNewText: { fontSize: 13, fontWeight: '600', color: '#888' },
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
