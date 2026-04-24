import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Share,
} from 'react-native';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';

const CONTACTS = [
  {
    id: 'c1',
    name: 'Carla Schoen',
    phone: '207.555.0119',
    avatar:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80',
  },
  {
    id: 'c2',
    name: 'Esther Howard',
    phone: '702.555.0122',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80',
  },
  {
    id: 'c3',
    name: 'Robert Fox',
    phone: '239.555.0108',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&q=80',
  },
  {
    id: 'c4',
    name: 'Jacob Jones',
    phone: '316.555.0116',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&q=80',
  },
  {
    id: 'c5',
    name: 'Darlene Robertson',
    phone: '629.555.0129',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&q=80',
  },
  {
    id: 'c6',
    name: 'Ralph Edwards',
    phone: '203.555.0106',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80',
  },
  {
    id: 'c7',
    name: 'Ronald Richards',
    phone: '209.555.0104',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
  },
  {
    id: 'c8',
    name: 'Courtney Henry',
    phone: '209.555.0104',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80',
  },
  {
    id: 'c9',
    name: 'Floyd Miles',
    phone: '415.555.0132',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&q=80',
  },
  {
    id: 'c10',
    name: 'Kristin Watson',
    phone: '316.555.0177',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
  },
];

export default function InviteScreen() {
  const [invitedIds, setInvitedIds] = useState<Set<string>>(new Set());

  const handleInvite = (id: string, name: string) => {
    Share.share({
      message: `Hey ${name}! Join me on Fashion App. Download now: https://fashion.app`,
    })
      .then(res => {
        if (res.action !== Share.dismissedAction)
          setInvitedIds(prev => new Set([...prev, id]));
      })
      .catch(() => {});
  };

  return (
    <View style={s.page}>
      <PageHeader title="Invite Friends" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {CONTACTS.map((c, i) => {
          const invited = invitedIds.has(c.id);
          return (
            <View key={c.id} style={[s.row, i === 0 && s.rowFirst]}>
              <View style={s.left}>
                <Image source={{ uri: c.avatar }} style={s.avatar} />
                <View>
                  <Text style={s.name}>{c.name}</Text>
                  <Text style={s.phone}>{c.phone}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[s.btn, invited && s.btnInvited]}
                onPress={() => !invited && handleInvite(c.id, c.name)}
                disabled={invited}
                activeOpacity={0.8}
              >
                <Text style={[s.btnTxt, invited && s.btnTxtInvited]}>
                  {invited ? 'Invited' : 'Invite'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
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
    paddingHorizontal: APP_PADDING,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  rowFirst: { borderTopWidth: 1, borderTopColor: Colors.border },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
    minWidth: 0,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.bgWarm,
    borderWidth: 2,
    borderColor: Colors.white,
    ...Shadow.card,
  },
  name: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  phone: { fontSize: FontSize.xs, color: Colors.textMuted, letterSpacing: 0.2 },
  btn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    ...Shadow.button,
  },
  btnInvited: {
    backgroundColor: Colors.bgWarm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    shadowOpacity: 0,
  },
  btnTxt: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.white,
  },
  btnTxtInvited: { color: Colors.textMuted },
});
