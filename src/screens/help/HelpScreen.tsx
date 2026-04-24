import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Linking,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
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

const FAQ_CATEGORIES = ['All', 'Services', 'General', 'Account'];

const FAQ_ITEMS = [
  {
    q: "Can I track my order's delivery status?",
    a: 'Yes! Go to My Orders → Active, then tap Track Order.',
    cat: 'Services',
  },
  {
    q: 'Is there a return policy?',
    a: 'Yes, 30-day returns on all items in original condition.',
    cat: 'Services',
  },
  {
    q: 'Can I save favorite items for later?',
    a: 'Tap the heart icon on any product to add it to your Wishlist.',
    cat: 'General',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'Cards, PayPal, Apple Pay, and Google Pay.',
    cat: 'General',
  },
  {
    q: 'How to add a review?',
    a: 'Go to My Orders → Completed → Leave Review.',
    cat: 'Account',
  },
  {
    q: 'How do I change my password?',
    a: 'Profile → Settings → Password Manager.',
    cat: 'Account',
  },
];

const CONTACT_CHANNELS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: '(480) 555-0103',
    icon: 'whatsapp',
    href: 'https://wa.me/14805550103',
  },
  {
    id: 'website',
    label: 'Website',
    detail: 'www.fashion.com',
    icon: 'web',
    href: 'https://fashion.com',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    detail: '@FashionApp',
    icon: 'facebook',
    href: 'https://facebook.com',
  },
  {
    id: 'twitter',
    label: 'Twitter',
    detail: '@FashionApp',
    icon: 'twitter',
    href: 'https://twitter.com',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: '@fashion_app',
    icon: 'instagram',
    href: 'https://instagram.com',
  },
];

export default function HelpScreen() {
  const [activeTab, setActiveTab] = useState<'faq' | 'contact'>('faq');
  const [activeCat, setActiveCat] = useState('All');
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);
  const [openChanId, setOpenChanId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filtered = FAQ_ITEMS.filter(
    f =>
      (activeCat === 'All' || f.cat === activeCat) &&
      (!search || f.q.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <View style={s.page}>
      <PageHeader title="Help Center" />

      {/* Search */}
      <View style={s.searchWrap}>
        <MaterialCommunityIcons
          name="magnify"
          size={18}
          color={Colors.textMuted}
        />
        <TextInput
          style={s.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Search"
          placeholderTextColor={Colors.textMuted}
        />
      </View>

      {/* Tabs */}
      <View style={s.tabs}>
        {(['faq', 'contact'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[s.tab, activeTab === tab && s.tabActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[s.tabTxt, activeTab === tab && s.tabTxtActive]}>
              {tab === 'faq' ? 'FAQ' : 'Contact Us'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── FAQ Tab ── */}
        {activeTab === 'faq' && (
          <>
            {/* Category chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={s.catRow}
            >
              {FAQ_CATEGORIES.map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[s.catChip, activeCat === cat && s.catChipActive]}
                  onPress={() => setActiveCat(cat)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      s.catChipTxt,
                      activeCat === cat && s.catChipTxtActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* FAQ list */}
            {filtered.map((item, i) => (
              <View key={i} style={s.faqItem}>
                <TouchableOpacity
                  style={s.faqTrigger}
                  onPress={() => setOpenFaqId(openFaqId === i ? null : i)}
                  activeOpacity={0.8}
                >
                  <Text style={s.faqQ}>{item.q}</Text>
                  <MaterialCommunityIcons
                    name={openFaqId === i ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={openFaqId === i ? Colors.primary : Colors.textMuted}
                  />
                </TouchableOpacity>
                {openFaqId === i && <Text style={s.faqA}>{item.a}</Text>}
              </View>
            ))}
          </>
        )}

        {/* ── Contact Tab ── */}
        {activeTab === 'contact' && (
          <>
            {CONTACT_CHANNELS.map(ch => (
              <View key={ch.id} style={s.contactItem}>
                <TouchableOpacity
                  style={s.contactTrigger}
                  onPress={() =>
                    setOpenChanId(openChanId === ch.id ? null : ch.id)
                  }
                  activeOpacity={0.8}
                >
                  <View style={s.contactLeft}>
                    <View style={s.contactIcon}>
                      <MaterialCommunityIcons
                        name={ch.icon as any}
                        size={18}
                        color={Colors.primary}
                      />
                    </View>
                    <Text style={s.contactLabel}>{ch.label}</Text>
                  </View>
                  <MaterialCommunityIcons
                    name={openChanId === ch.id ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={
                      openChanId === ch.id ? Colors.primary : Colors.textMuted
                    }
                  />
                </TouchableOpacity>

                {openChanId === ch.id && (
                  <TouchableOpacity
                    style={s.contactDetail}
                    onPress={() => Linking.openURL(ch.href)}
                    activeOpacity={0.7}
                  >
                    <Text style={s.contactDetailTxt}>• {ch.detail}</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },

  /* Search */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginHorizontal: APP_PADDING,
    marginVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    ...Shadow.card,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },

  /* Tabs */
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 13,
    alignItems: 'center',
    borderBottomWidth: 2.5,
    borderBottomColor: 'transparent',
    marginBottom: -1.5,
  },
  tabActive: { borderBottomColor: Colors.primary },
  tabTxt: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
  },
  tabTxtActive: {
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },

  /* Category chips */
  catRow: {
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  catChip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  catChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  catChipTxt: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  catChipTxtActive: { color: Colors.white },

  /* FAQ */
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  faqTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  faqQ: {
    flex: 1,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  faqA: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    lineHeight: 22,
    paddingBottom: Spacing.md,
  },

  /* Contact */
  contactItem: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  contactTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  contactIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  contactDetail: { paddingLeft: 52, paddingBottom: Spacing.md },
  contactDetailTxt: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: FontWeight.medium,
  },
});
