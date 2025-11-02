/**
 * Educational App Design System v2.0 - Enhanced Design Tokens
 * Modern gamified learning platform with smooth 3D elements
 */

export const colors = {
  primary: {
    teal: '#4A9B9F',
    darkTeal: '#3D7B7E',
  },
  secondary: {
    orange: '#F4A460',
    yellow: '#F5D76E',
    green: '#8FD14F',
    pink: '#F4A7A7',
    lightBlue: '#A8C5DD',
  },
  neutrals: {
    darkGray: '#2C3E50',
    mediumGray: '#6C757D',
    lightGray: '#E8EAED',
    paleGray: '#F5F7FA',
    white: '#FFFFFF',
  },
  background: {
    main: '#E8EDF3',
    gradientStart: '#E0E8F0',
    gradientEnd: '#D4DCE6',
    cardDefault: '#FFFFFF',
    cardTinted: {
      yellow: '#FFF9E6',
      green: '#E8F5E3',
      blue: '#E3F2F9',
      pink: '#FFE8E8',
    },
  },
  accents: {
    success: '#4CAF50',
    warning: '#FF9800',
    info: '#2196F3',
    streak: '#FF6B35',
  },
  overlays: {
    lightOverlay: 'rgba(255, 255, 255, 0.9)',
    darkOverlay: 'rgba(0, 0, 0, 0.05)',
  },
};

export const typography = {
  fontFamily: {
    primary: 'SF Pro Display, Inter, -apple-system, system-ui, sans-serif',
  },
  fontSize: {
    hero: '52px',
    title: '26px',
    subtitle: '19px',
    body: '15px',
    caption: '13px',
    label: '12px',
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    hero: 1.1,
    title: 1.2,
    subtitle: 1.3,
    body: 1.5,
    caption: 1.4,
    label: 1.3,
  },
  letterSpacing: {
    hero: '-0.02em',
    title: '-0.01em',
    label: '0.05em',
    normal: '0',
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  containerPadding: '20px',
  cardPadding: {
    compact: '16px',
    default: '20px',
    comfortable: '24px',
  },
  sectionGap: '24px',
  gridGap: '16px',
  listItemGap: '12px',
};

export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  full: '9999px',
  card: '28px',
  button: '14px',
  badge: '20px',
  avatar: '50%',
  screen: '32px',
};

export const shadows = {
  sm: '0 1px 3px rgba(0, 0, 0, 0.08)',
  md: '0 4px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 8px 24px rgba(0, 0, 0, 0.12)',
  xl: '0 12px 32px rgba(0, 0, 0, 0.15)',
  inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
  glow: '0 0 20px rgba(74, 155, 159, 0.3)',
  cardElevation: '0 2px 8px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
  navShadow: '0 -2px 16px rgba(0, 0, 0, 0.1)',
};

export const transitions = {
  fast: '100ms ease-in-out',
  normal: '200ms ease-out',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  progress: '600ms ease-in-out',
  counter: '800ms ease-out',
};

export const breakpoints = {
  mobile: '320px',
  tablet: '429px',
  desktop: '835px',
};

export const gradients = {
  background: `linear-gradient(180deg, ${colors.background.gradientStart} 0%, ${colors.background.gradientEnd} 100%)`,
  teal: `linear-gradient(135deg, ${colors.primary.teal} 0%, ${colors.primary.darkTeal} 100%)`,
  success: `linear-gradient(135deg, ${colors.accents.success} 0%, #66BB6A 100%)`,
  warning: `linear-gradient(135deg, ${colors.accents.warning} 0%, #FFB74D 100%)`,
};

