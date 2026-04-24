import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import type { CheckoutNavProp } from '../../types/types';

const PRIMARY = '#3D2010';
// const BORDER = '#E8E0D8';

interface Props {
  navigation: CheckoutNavProp<'PaymentSuccess'>;
}

export default function PaymentSuccessScreen({ navigation }: Props) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 6,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, scale]);

  return (
    <View style={styles.container}>
      {/* Header – minimal */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            // Pop back to start (root of stack)
            navigation.popToTop();
          }}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.body}>
        {/* Animated checkmark circle */}
        <Animated.View
          style={[styles.successCircle, { transform: [{ scale }] }]}
        >
          <Text style={styles.checkmark}>✓</Text>
        </Animated.View>

        <Animated.View style={[styles.textBlock, { opacity }]}>
          <Text style={styles.successTitle}>Payment Successful!</Text>
          <Text style={styles.successSub}>Thank you for your purchase.</Text>
        </Animated.View>

        <Animated.View style={[styles.buttonGroup, { opacity }]}>
          <TouchableOpacity
            style={styles.btnPrimary}
            activeOpacity={0.85}
            onPress={() => {
              // Navigate to order tracking (replace with real nav target)
              navigation.popToTop();
            }}
          >
            <Text style={styles.btnPrimaryText}>View Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnSecondary}
            activeOpacity={0.85}
            onPress={() => {
              // Navigate to receipt (replace with real nav target)
              navigation.popToTop();
            }}
          >
            <Text style={styles.btnSecondaryText}>View E-Receipt</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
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

  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  successCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: PRIMARY,
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  checkmark: { fontSize: 52, color: '#fff' },

  textBlock: { alignItems: 'center', marginBottom: 48 },
  successTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  successSub: { fontSize: 14, color: '#888' },

  buttonGroup: { width: '100%', gap: 12 },
  btnPrimary: {
    backgroundColor: PRIMARY,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnSecondary: {
    backgroundColor: '#fff',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#D0C8C0',
  },
  btnSecondaryText: { color: PRIMARY, fontWeight: '700', fontSize: 15 },
});
