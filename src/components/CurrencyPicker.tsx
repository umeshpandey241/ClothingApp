import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useCurrency, CURRENCIES } from '../context/CurrencyContext';
import type { CurrencyCode } from '../types/types';
import { Colors, FontSize, FontWeight, Radius, Shadow } from '../theme/theme';

export default function CurrencyPicker() {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);

  return (
    <View style={{ position: 'relative', zIndex: 10 }}>
      <TouchableOpacity
        style={s.trigger}
        onPress={() => setOpen(v => !v)}
        activeOpacity={0.8}
      >
        <Text style={s.flag}>{currency.flag}</Text>
        <Text style={s.code}>{currency.code}</Text>
        <MaterialCommunityIcons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={14}
          color={Colors.textMuted}
        />
      </TouchableOpacity>

      {open && (
        <View style={s.dropdown}>
          {CURRENCIES.map(opt => (
            <TouchableOpacity
              key={opt.code}
              style={[s.option, opt.code === currency.code && s.optionActive]}
              onPress={() => {
                setCurrency(opt.code as CurrencyCode);
                setOpen(false);
              }}
            >
              <Text style={s.optFlag}>{opt.flag}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.optCode}>{opt.code}</Text>
                <Text style={s.optLabel}>{opt.label}</Text>
              </View>
              <Text style={s.optSymbol}>{opt.symbol}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: Colors.bgWarm,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  flag: { fontSize: 14 },
  code: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  dropdown: {
    position: 'absolute',
    top: 42,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    minWidth: 190,
    zIndex: 999,
    ...Shadow.cardHover,
  },
  option: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 },
  optionActive: { backgroundColor: 'rgba(61,43,31,0.06)' },
  optFlag: { fontSize: 18 },
  optCode: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  optLabel: { fontSize: FontSize.xs, color: Colors.textMuted },
  optSymbol: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.primary,
  },
});
