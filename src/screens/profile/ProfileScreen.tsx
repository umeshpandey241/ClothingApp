// ProfileScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import BottomNavBar from '../../components/BottomNavBar';
import PageHeader from '../../components/PageHeader';

const MENU = [
  { id: 'profile', icon: 'account-outline', label: 'Your Profile' },
  { id: 'payment', icon: 'credit-card-outline', label: 'Payment Methods' },
  { id: 'orders', icon: 'clipboard-list-outline', label: 'My Orders' },
  { id: 'settings', icon: 'cog-outline', label: 'Settings' },
  { id: 'help', icon: 'help-circle-outline', label: 'Help Center' },
  { id: 'privacy', icon: 'lock-outline', label: 'Privacy Policy' },
  { id: 'invite', icon: 'account-plus-outline', label: 'Invite Friends' },
  { id: 'logout', icon: 'logout', label: 'Log Out', danger: true },
];

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const navigation = useNavigation<any>();
  const [logoutVisible, setLogoutVisible] = useState(false);

  const handleMenu = (id: string) => {
    if (id === 'logout') {
      setLogoutVisible(true);
      return;
    }
    if (id === 'orders') navigation.navigate('Orders');
    if (id === 'settings') navigation.navigate('Settings');
    if (id === 'payment') navigation.navigate('Payment');
    if (id === 'help') navigation.navigate('Help');
    if (id === 'privacy') navigation.navigate('Privacy');
    if (id === 'invite') navigation.navigate('Invite');
  };

  const handleConfirmLogout = () => {
    setLogoutVisible(false);
    signOut();
  };

  return (
    <View style={ps.page}>
      <PageHeader title="Profile" />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Avatar */}
        <View style={ps.avatarSection}>
          <View style={ps.avatarWrap}>
            <Image
              source={{
                uri: user?.avatar ?? 'https://via.placeholder.com/100',
              }}
              style={ps.avatar}
            />
            <TouchableOpacity style={ps.editBtn}>
              <MaterialCommunityIcons
                name="pencil"
                size={12}
                color={Colors.white}
              />
            </TouchableOpacity>
          </View>
          <Text style={ps.name}>{user?.name ?? 'Guest'}</Text>
          <Text style={ps.email}>{user?.email ?? ''}</Text>
        </View>

        {/* Menu */}
        <View style={{ paddingHorizontal: APP_PADDING }}>
          {MENU.map((item, i) => (
            <TouchableOpacity
              key={item.id}
              style={[ps.menuItem, i === 0 && ps.menuFirst]}
              onPress={() => handleMenu(item.id)}
            >
              <View style={ps.menuLeft}>
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={22}
                  color={(item as any).danger ? Colors.danger : Colors.primary}
                />
                <Text
                  style={[
                    ps.menuLabel,
                    (item as any).danger && { color: Colors.danger },
                  ]}
                >
                  {item.label}
                </Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={Colors.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* ── Logout Bottom Sheet Modal ── */}
      <Modal
        visible={logoutVisible}
        transparent
        animationType="slide" // slides up from bottom
        onRequestClose={() => setLogoutVisible(false)}
      >
        {/* Dim overlay — tap to dismiss */}
        <Pressable style={ps.overlay} onPress={() => setLogoutVisible(false)}>
          {/* Sheet — stop touch from bubbling to overlay */}
          <Pressable style={ps.sheet} onPress={() => {}}>
            {/* Drag handle */}
            <View style={ps.handle} />

            <Text style={ps.sheetTitle}>Logout</Text>
            <Text style={ps.sheetSubtitle}>
              Are you sure you want to log out?
            </Text>

            <View style={ps.btnRow}>
              {/* Cancel — outlined pill */}
              <TouchableOpacity
                style={[ps.btn, ps.btnCancel]}
                onPress={() => setLogoutVisible(false)}
                activeOpacity={0.7}
              >
                <Text style={ps.btnCancelText}>Cancel</Text>
              </TouchableOpacity>

              {/* Confirm — filled dark pill */}
              <TouchableOpacity
                style={[ps.btn, ps.btnLogout]}
                onPress={handleConfirmLogout}
                activeOpacity={0.8}
              >
                <Text style={ps.btnLogoutText}>Yes, Logout</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <BottomNavBar activeTab="Profile" />
    </View>
  );
}

const ps = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },

  // ── existing styles ──
  avatarSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.sm,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: Colors.white,
    ...Shadow.cardHover,
  },
  editBtn: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  email: { fontSize: FontSize.sm, color: Colors.textMuted },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuFirst: { borderTopWidth: 1, borderTopColor: Colors.border },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  menuLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
  },

  // ── bottom sheet ──
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end', // anchor to bottom
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl + 8, // extra room above home bar
    paddingHorizontal: APP_PADDING,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    marginBottom: Spacing.md,
  },
  sheetTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  sheetSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 50, // full pill shape
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnCancel: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: 'transparent',
  },
  btnCancelText: {
    fontSize: FontSize.sm,
    // fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
  },
  btnLogout: {
    backgroundColor: Colors.primary, // dark brown/primary from your theme
  },
  btnLogoutText: {
    fontSize: FontSize.sm,
    // fontWeight: FontWeight.semiBold,
    color: Colors.white,
  },
});
