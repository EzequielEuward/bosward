import { createTheme, type PaletteColor, type PaletteColorOptions } from '@mui/material/styles';
import { designTokens } from './tokens';

declare module '@mui/material/styles' {
  interface Palette {
    gold: PaletteColor;
  }
  interface PaletteOptions {
    gold?: PaletteColorOptions;
  }
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: designTokens.colors.brand.black,
      light: designTokens.colors.neutral[800],
      dark: designTokens.colors.brand.obsidian,
      contrastText: '#ffffff',
    },
    secondary: {
      main: designTokens.colors.neutral[100],
      light: '#ffffff',
      dark: designTokens.colors.neutral[200],
      contrastText: designTokens.colors.neutral[900],
    },
    gold: {
      main: designTokens.colors.brand.gold,
      light: designTokens.colors.brand.goldLight,
      dark: designTokens.colors.brand.goldDark,
      contrastText: '#000000',
    },
    error: {
      main: designTokens.colors.semantic.error,
      contrastText: '#ffffff',
    },
    success: {
      main: designTokens.colors.semantic.success,
      contrastText: '#ffffff',
    },
    warning: {
      main: designTokens.colors.semantic.warning,
      contrastText: '#ffffff',
    },
    info: {
      main: designTokens.colors.semantic.info,
      contrastText: '#ffffff',
    },
    background: {
      default: '#fbfbfb',
      paper: '#ffffff',
    },
    text: {
      primary: designTokens.colors.neutral[900],
      secondary: designTokens.colors.neutral[600],
    },
    divider: designTokens.colors.neutral[200],
  },
  typography: {
    fontFamily: designTokens.typography.fontSans,
    h1: { fontFamily: designTokens.typography.fontSerif, fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontFamily: designTokens.typography.fontSerif, fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontFamily: designTokens.typography.fontSerif, fontWeight: 600 },
    h4: { fontFamily: designTokens.typography.fontSans, fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontFamily: designTokens.typography.fontSans, fontWeight: 600, letterSpacing: '-0.01em' },
    h6: { fontFamily: designTokens.typography.fontSans, fontWeight: 600 },
    subtitle1: { fontFamily: designTokens.typography.fontSans, fontWeight: 500 },
    body1: { fontFamily: designTokens.typography.fontSans, color: designTokens.colors.neutral[700] },
    body2: { fontFamily: designTokens.typography.fontSans, color: designTokens.colors.neutral[600] },
    button: { fontFamily: designTokens.typography.fontSans, textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: 'none',
          padding: '10px 20px',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: designTokens.shadows.cardHover,
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        containedPrimary: {
          backgroundColor: designTokens.colors.brand.black,
          color: '#ffffff',
          '&:hover': {
            backgroundColor: designTokens.colors.brand.obsidian,
          },
        },
        outlined: {
          borderColor: designTokens.colors.neutral[300],
          color: designTokens.colors.neutral[800],
          '&:hover': {
            backgroundColor: designTokens.colors.neutral[100],
            borderColor: designTokens.colors.neutral[400],
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: designTokens.borders.subtleLight,
          boxShadow: designTokens.shadows.card,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundImage: 'none',
        },
        elevation1: { boxShadow: designTokens.shadows.card },
        elevation2: { boxShadow: designTokens.shadows.cardHover },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          transition: 'all 0.2s ease',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: designTokens.colors.neutral[400],
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: designTokens.colors.brand.gold,
            borderWidth: '2px',
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& th': {
            backgroundColor: designTokens.colors.neutral[100],
            color: designTokens.colors.neutral[600],
            fontWeight: 600,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            borderBottom: `1px solid ${designTokens.colors.neutral[200]}`,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${designTokens.colors.neutral[100]}`,
          padding: '16px 20px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontWeight: 600,
          fontSize: '0.75rem',
        },
      },
    },
  },
});

export default theme;
