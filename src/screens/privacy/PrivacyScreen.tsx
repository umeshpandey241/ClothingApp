import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import {
  Colors,
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  APP_PADDING,
} from '../../theme/theme';
import PageHeader from '../../components/PageHeader';

const SECTIONS = [
  {
    heading: 'Cancellation Policy',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.',
    ],
  },
  {
    heading: 'Terms & Conditions',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.',
    ],
  },
  {
    heading: 'Data & Privacy',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.',
    ],
  },
  {
    heading: 'Cookie Policy',
    paragraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    ],
  },
];

export default function PrivacyScreen() {
  return (
    <View style={s.page}>
      <PageHeader title="Privacy Policy" />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: APP_PADDING,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {SECTIONS.map(sec => (
          <View key={sec.heading} style={s.section}>
            <Text style={s.heading}>{sec.heading}</Text>
            {sec.paragraphs.map((p, i) => (
              <Text key={i} style={s.paragraph}>
                {p}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.bg },
  section: { marginBottom: Spacing.xl },
  heading: {
    fontFamily: FontFamily.display,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
    marginBottom: Spacing.md,
    lineHeight: 26,
  },
  paragraph: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: Spacing.md,
  },
});
