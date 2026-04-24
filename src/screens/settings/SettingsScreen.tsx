import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  // Shadow,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';
import { useNavigation } from '@react-navigation/native';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure? This action is permanent and cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {} },
      ],
    );
  };

  const MENU = [
    {
      id: 'notifications',
      icon: 'bell-outline',
      label: 'Notification Settings',
      toggle: true,
      value: notifications,
      onToggle: setNotifications,
    },
    {
      id: 'password',
      icon: 'lock-outline',
      label: 'Password Manager',
      toggle: false,
      onPress: () => {
        (navigation as any).navigate('Password');
      },
    },
    {
      id: 'dark',
      icon: 'weather-night',
      label: 'Dark Mode',
      toggle: true,
      value: darkMode,
      onToggle: setDarkMode,
    },
    {
      id: 'privacy',
      icon: 'shield-outline',
      label: 'Privacy Policy',
      toggle: false,
      onPress: () => {},
    },
    {
      id: 'delete',
      icon: 'delete-outline',
      label: 'Delete Account',
      toggle: false,
      danger: true,
      onPress: handleDeleteAccount,
    },
  ];

  return (
    <View style={s.page}>
      <PageHeader title="Settings" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {MENU.map((item, i) => (
          <TouchableOpacity
            key={item.id}
            style={[s.row, i === 0 && s.rowFirst]}
            onPress={!item.toggle ? item.onPress : undefined}
            activeOpacity={item.toggle ? 1 : 0.7}
          >
            <View style={s.rowLeft}>
              <View
                style={[s.iconWrap, (item as any).danger && s.iconWrapDanger]}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={(item as any).danger ? Colors.danger : Colors.primary}
                />
              </View>
              <Text style={[s.label, (item as any).danger && s.labelDanger]}>
                {item.label}
              </Text>
            </View>

            {item.toggle ? (
              <Switch
                value={item.value}
                onValueChange={item.onToggle as any}
                trackColor={{ false: Colors.border, true: Colors.accentLight }}
                thumbColor={item.value ? Colors.primary : Colors.textMuted}
              />
            ) : (
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={(item as any).danger ? Colors.danger : Colors.textMuted}
              />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowFirst: { borderTopWidth: 1, borderTopColor: Colors.border },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapDanger: { backgroundColor: 'rgba(232,93,74,0.10)' },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
  },
  labelDanger: { color: Colors.danger },
});
