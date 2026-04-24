import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CurrencyPill from './ui/CurrencyPill';

interface HeaderProps {
  location?: string;
  notificationCount?: number;
}

const Header: React.FC<HeaderProps> = ({
  location = 'New York, USA',
  notificationCount = 1,
}) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.locationLabel}>Location</Text>

        <View style={styles.locationRow}>
          <MaterialCommunityIcons name="map-marker" size={16} color="#000" />

          <Text style={styles.locationText}>{location}</Text>

          <MaterialCommunityIcons name="chevron-down" size={18} color="#000" />
        </View>
      </View>

      <View style={styles.headerRight}>
        <CurrencyPill />
        <TouchableOpacity
          style={styles.avatarWrapper}
          onPress={() => navigation.navigate('Notifications')}
          accessibilityLabel={`Notifications${
            notificationCount > 0 ? ` (${notificationCount} new)` : ''
          }`}
          activeOpacity={0.7}
        >
          <View style={styles.avatar}>
            <MaterialCommunityIcons
              name="bell-outline"
              size={22}
              color="#000"
            />
          </View>

          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  headerLeft: {},

  locationLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6, // If error, replace with marginRight on elements
  },

  locationText: {
    fontSize: 14,
    fontWeight: '600',
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // fallback: marginLeft
  },

  avatarWrapper: {
    position: 'relative',
  },

  avatar: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
