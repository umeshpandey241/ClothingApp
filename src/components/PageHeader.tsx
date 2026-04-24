import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import {
  Colors,
  FontSize,
  FontWeight,
  Spacing,
  Radius,
  Shadow,
  APP_PADDING,
  isTablet,
} from '../theme/theme';

const STATUS_BAR_HEIGHT =
  Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 0;
const BTN_SIZE = isTablet ? 48 : 40;
const ICON_SIZE = isTablet ? 24 : 20;

interface PageHeaderProps {
  title: string;
  onBack?: () => void;
  rightIcon?: React.ReactNode;
  hideBack?: boolean;
  transparent?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  onBack,
  rightIcon,
  hideBack = false,
  transparent = false,
}) => {
  const navigation = useNavigation<any>();
  const handleBack = onBack ?? (() => navigation.goBack());

  return (
    <View style={[styles.container, transparent && styles.transparent]}>
      {/* Left — back button or spacer */}
      {hideBack ? (
        <View style={styles.slot} />
      ) : (
        <TouchableOpacity
          style={styles.backBtn}
          onPress={handleBack}
          activeOpacity={0.8}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={ICON_SIZE}
            color={Colors.textPrimary}
          />
        </TouchableOpacity>
      )}

      {/* Centre — title */}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {/* Right — custom icon or spacer */}
      <View style={styles.slot}>{rightIcon ?? null}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: APP_PADDING,
    paddingTop: Spacing.lg + STATUS_BAR_HEIGHT,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.bg,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  backBtn: {
    width: BTN_SIZE,
    height: BTN_SIZE,
    borderRadius: Radius.full,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginHorizontal: Spacing.sm,
  },
  slot: {
    width: BTN_SIZE,
    height: BTN_SIZE,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

export default PageHeader;
