import React from 'react';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { Colors, isTablet } from '../theme/theme';

type TabId = 'Home' | 'WishList' | 'Cart' | 'Message' | 'Profile';

interface TabItem {
  id: TabId;
  screen: string;
  active: string;
  inactive: string;
}

const TABS: TabItem[] = [
  {
    id: 'Home',
    screen: 'Home',
    active: 'home-variant',
    inactive: 'home-variant-outline',
  },
  {
    id: 'WishList',
    screen: 'Wishlist',
    active: 'heart',
    inactive: 'heart-outline',
  },
  {
    id: 'Cart',
    screen: 'Cart',
    active: 'shopping',
    inactive: 'shopping-outline',
  },
  {
    id: 'Message',
    screen: 'Notifications',
    active: 'bell',
    inactive: 'bell-outline',
  },
  {
    id: 'Profile',
    screen: 'Profile',
    active: 'account-circle',
    inactive: 'account-circle-outline',
  },
];

interface BottomNavBarProps {
  activeTab: TabId;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab }) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {TABS.map(tab => {
          const focused = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.item, focused && styles.itemActive]}
              onPress={() => {
                if (!focused) navigation.navigate(tab.screen as never);
              }}
              activeOpacity={0.75}
              hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
            >
              <MaterialCommunityIcons
                name={focused ? tab.active : tab.inactive}
                size={isTablet ? 28 : 24}
                color={focused ? Colors.primary : 'rgba(255,255,255,0.55)'}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const ITEM_SIZE = isTablet ? 58 : 46;

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: isTablet ? 24 : 20,
    left: isTablet ? 32 : 18,
    right: isTablet ? 32 : 18,
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: '#1e1a17',
    borderRadius: 999,
    paddingVertical: isTablet ? 10 : 8,
    paddingHorizontal: isTablet ? 10 : 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.28,
        shadowRadius: 16,
      },
      android: { elevation: 14 },
    }),
  },
  item: {
    flex: 1,
    height: ITEM_SIZE,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: '#FFFFFF',
  },
});

export default BottomNavBar;
