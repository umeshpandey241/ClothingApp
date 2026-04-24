import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  useCurrency,
  CURRENCIES,
  type CurrencyCode,
} from '../../context/CurrencyContext';

const CurrencyPill: React.FC = () => {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);

  const handleSelect = (code: CurrencyCode) => {
    setCurrency(code);
    setOpen(false);
  };

  return (
    <View>
      {/* Trigger */}
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setOpen(v => !v)}
        activeOpacity={0.7}
      >
        <Text style={styles.flag}>{currency.flag}</Text>
        <Text style={styles.code}>{currency.code}</Text>

        <MaterialCommunityIcons
          name="chevron-down"
          size={14}
          color="#000"
          style={[
            styles.chevron,
            open && { transform: [{ rotate: '180deg' }] },
          ]}
        />
      </TouchableOpacity>

      {/* Dropdown (Modal for outside click support) */}
      <Modal transparent visible={open} animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.dropdown}>
            {CURRENCIES.map(opt => (
              <TouchableOpacity
                key={opt.code}
                style={[
                  styles.option,
                  opt.code === currency.code && styles.activeOption,
                ]}
                onPress={() => handleSelect(opt.code)}
                activeOpacity={0.7}
              >
                <Text style={styles.optionFlag}>{opt.flag}</Text>

                <View style={styles.optionInfo}>
                  <Text style={styles.optionCode}>{opt.code}</Text>
                  <Text style={styles.optionLabel}>{opt.label}</Text>
                </View>

                <Text style={styles.optionSymbol}>{opt.symbol}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default CurrencyPill;

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  flag: {
    marginRight: 4,
  },

  code: {
    fontWeight: '600',
    marginRight: 4,
  },

  chevron: {},

  overlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 60,
    paddingRight: 16,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },

  dropdown: {
    width: 220,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 6,
    elevation: 5,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },

  activeOption: {
    backgroundColor: '#f0f0f0',
  },

  optionFlag: {
    marginRight: 10,
  },

  optionInfo: {
    flex: 1,
  },

  optionCode: {
    fontWeight: '600',
  },

  optionLabel: {
    fontSize: 12,
    color: '#666',
  },

  optionSymbol: {
    fontWeight: '600',
  },
});
