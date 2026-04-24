import { Platform, Dimensions } from 'react-native';

// ─────────────────────────────────────────────────────────────────────────────
// Device detection
// ─────────────────────────────────────────────────────────────────────────────
const { width: W, height: H } = Dimensions.get('window');

/** True on tablets — anything wider than 600 dp is considered a tablet */
export const isTablet: boolean = Math.min(W, H) >= 600;

/** Scale factor used to grow every dimension on tablets */
const TABLET_SCALE = isTablet ? 1.28 : 1;

/**
 * Scale a phone-optimised value for the current device.
 * On phones it returns the value unchanged.
 * On tablets it multiplies by TABLET_SCALE.
 */
export function rs(value: number): number {
  return Math.round(value * TABLET_SCALE);
}

// ─────────────────────────────────────────────────────────────────────────────
// Colors — unchanged between phone and tablet
// ─────────────────────────────────────────────────────────────────────────────
export const Colors = {
  primary: '#3D2B1F',
  primaryLight: '#6B4C3B',
  accent: '#C9A882',
  accentLight: '#E8D5B7',
  bg: '#FAFAF8',
  bgWarm: '#F5F0EB',
  bgCard: '#FFFFFF',
  bannerBg: '#EDE4D8',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  textMuted: '#A0A0A0',
  star: '#F5A623',
  white: '#FFFFFF',
  danger: '#E85D4A',
  timerBg: '#2D1B14',
  border: '#c7c2c2',
};

// ─────────────────────────────────────────────────────────────────────────────
// Typography — scales on tablets
// ─────────────────────────────────────────────────────────────────────────────
export const FontFamily = {
  display: Platform.select({ ios: 'Georgia', android: 'serif' }),
  body: Platform.select({ ios: 'System', android: 'sans-serif' }),
};

export const FontSize = {
  xs: rs(11),
  sm: rs(13),
  base: rs(15),
  md: rs(17),
  lg: rs(20),
  xl: rs(24),
  '2xl': rs(30),
};

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// ─────────────────────────────────────────────────────────────────────────────
// Spacing — scales on tablets
// ─────────────────────────────────────────────────────────────────────────────
export const Spacing = {
  xs: rs(4),
  sm: rs(8),
  md: rs(16),
  lg: rs(24),
  xl: rs(32),
  '2xl': rs(48),
};

// ─────────────────────────────────────────────────────────────────────────────
// Border radius — slightly larger on tablets
// ─────────────────────────────────────────────────────────────────────────────
export const Radius = {
  sm: rs(8),
  md: rs(14),
  lg: rs(20),
  xl: rs(28),
  full: 999,
};

// ─────────────────────────────────────────────────────────────────────────────
// Shadows
// ─────────────────────────────────────────────────────────────────────────────
export const Shadow = {
  card: {
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: isTablet ? 3 : 2 },
    shadowOpacity: 0.08,
    shadowRadius: isTablet ? 12 : 8,
    elevation: isTablet ? 4 : 3,
  },
  cardHover: {
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: isTablet ? 8 : 6 },
    shadowOpacity: 0.15,
    shadowRadius: isTablet ? 20 : 16,
    elevation: isTablet ? 10 : 8,
  },
  button: {
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: isTablet ? 12 : 8,
    elevation: isTablet ? 8 : 6,
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Layout
// ─────────────────────────────────────────────────────────────────────────────

/** Horizontal padding used on all screens */
export const APP_PADDING: number = isTablet ? 28 : 18;

/** Max content width — centres content on wide tablets */
export const MAX_CONTENT_WIDTH: number = isTablet ? 720 : W;

/**
 * Number of columns in a product grid.
 * Phone = 2, Tablet portrait = 3, Tablet landscape = 4
 */
export const GRID_COLUMNS: number = (() => {
  if (!isTablet) return 2;
  return W >= 900 ? 4 : 3;
})();

/** Banner height */
export const BANNER_HEIGHT: number = isTablet ? 260 : 180;

/** Bottom nav height — used for scroll padding */
export const NAV_HEIGHT: number = isTablet ? 72 : 62;

/** Scroll bottom padding so content clears the nav bar */
export const SCROLL_PADDING_BOTTOM: number = NAV_HEIGHT + 28;
