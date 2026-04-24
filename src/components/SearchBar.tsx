import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Radius,
  Shadow,
  rs,
} from '../theme/theme';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
  onFilterClick?: () => void;
  navigable?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search',
  onSearch,
  onFilterClick,
  navigable = true,
}) => {
  const [value, setValue] = useState('');
  const navigation = useNavigation<any>();

  const handleChange = (text: string) => {
    setValue(text);
    onSearch?.(text);
  };

  return (
    <View style={styles.searchBar}>
      {navigable ? (
        <Pressable
          style={({ pressed }) => [
            styles.inputWrap,
            pressed && styles.inputWrapPressed,
          ]}
          onPress={() => navigation.navigate('Search')}
          accessibilityRole="search"
          accessibilityLabel="Open search"
        >
          <MaterialCommunityIcons
            name="magnify"
            size={rs(18)}
            color={Colors.textMuted}
            style={styles.icon}
          />
          <MaterialCommunityIcons
            name="text-search"
            size={rs(14)}
            color={Colors.textMuted}
            style={{ opacity: 0 }}
          />
          {/* Fake placeholder text */}
          <View style={styles.fakePlaceholder} pointerEvents="none">
            <MaterialCommunityIcons
              name="magnify"
              size={0} // hidden, just for layout parity
            />
          </View>
        </Pressable>
      ) : (
        <View style={styles.inputWrap}>
          <MaterialCommunityIcons
            name="magnify"
            size={rs(18)}
            color={Colors.textMuted}
            style={styles.icon}
          />
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor={Colors.textMuted}
            value={value}
            onChangeText={handleChange}
            accessibilityLabel="Search products"
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            clearButtonMode="while-editing"
          />
        </View>
      )}

      {/* ── Filter Button ── */}
      <TouchableOpacity
        style={styles.filterBtn}
        onPress={() => {
          onFilterClick?.();
          navigation.navigate('Filter');
        }}
        activeOpacity={0.75}
        accessibilityLabel="Open filters"
      >
        <MaterialCommunityIcons
          name="tune-variant"
          size={rs(20)}
          color={Colors.white}
        />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },

  // ── Input wrap (shared between navigable + real) ──
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgWarm,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm + 2,
    height: rs(44),
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  inputWrapPressed: {
    backgroundColor: Colors.accentLight,
    borderColor: Colors.accent,
  },

  icon: {
    marginRight: Spacing.xs + 2,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: FontSize.base,
    fontFamily: FontFamily.body,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },

  fakePlaceholder: {
    // Used only in navigable mode — invisible height filler so the bar
    // has the same height as when it hosts a real TextInput.
    flex: 1,
    height: rs(44),
  },

  // ── Filter button ──
  filterBtn: {
    width: rs(44),
    height: rs(44),
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadow.button,
  },
});
