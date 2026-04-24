import React from 'react';
import { View, ScrollView, StatusBar, StyleSheet } from 'react-native';
import { Colors, SCROLL_PADDING_BOTTOM } from '../../theme/theme';
import { BottomNavBar } from '../../components/BottomNavBar';
import HomeHeader from './HomeHeader';
import HomeSearchBar from './HomeSearchBar';
import HeroBanner from '../../components/HeroBanner';
import CategorySection from '../../components/CategorySection';
import FlashSaleSection from './FlashSaleSection';

export default function HomeScreen() {
  return (
    <View style={s.shell}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: SCROLL_PADDING_BOTTOM }}
      >
        <HomeHeader />
        <HomeSearchBar />
        <HeroBanner />
        <CategorySection />
        <FlashSaleSection />
      </ScrollView>

      <BottomNavBar activeTab="Home" />
    </View>
  );
}

const s = StyleSheet.create({
  shell: { flex: 1, backgroundColor: Colors.bg },
});
