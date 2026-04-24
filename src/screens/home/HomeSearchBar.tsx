import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/index';
import {
  Colors,
  FontSize,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
} from '../../theme/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function HomeSearchBar() {
  const navigation = useNavigation<Nav>();

  return (
    <TouchableOpacity
      style={s.searchWrap}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('Search')}
    >
      <View style={s.searchInputWrap} pointerEvents="none">
        <MaterialCommunityIcons
          name="magnify"
          size={18}
          color={Colors.textMuted}
          style={{ marginLeft: 12 }}
        />
        <TextInput
          placeholder="Search"
          placeholderTextColor={Colors.textMuted}
          style={s.searchInput}
          editable={false}
          pointerEvents="none"
        />
      </View>
      <TouchableOpacity
        style={s.filterBtn}
        onPress={() => navigation.navigate('Filter')}
      >
        <MaterialCommunityIcons
          name="tune-variant"
          size={18}
          color={Colors.white}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  searchWrap: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: APP_PADDING,
    marginBottom: Spacing.lg,
  },
  searchInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 8,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.button,
  },
});
