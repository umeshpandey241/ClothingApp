import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/index';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  // Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import CurrencyPicker from '../../components/CurrencyPicker';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function HomeHeader() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={s.header}>
      <View>
        <Text style={s.locationLabel}>Location</Text>
        <View style={s.locationRow}>
          <MaterialCommunityIcons
            name="map-marker"
            size={14}
            color={Colors.primary}
          />
          <Text style={s.locationText}>New York, USA</Text>
          <MaterialCommunityIcons
            name="chevron-down"
            size={14}
            color={Colors.textSecondary}
          />
        </View>
      </View>

      <View style={s.headerRight}>
        <CurrencyPicker />
        <TouchableOpacity
          style={s.bellWrap}
          onPress={() => navigation.navigate('Notifications')}
        >
          <MaterialCommunityIcons
            name="bell-outline"
            size={22}
            color={Colors.textPrimary}
          />
          <View style={s.bellBadge} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: APP_PADDING,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  locationLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bellWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  bellBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.danger,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
});
