import { createTheme, type PaletteColor, type PaletteColorOptions } from '@mui/material/styles';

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
        primary: {
            main: '#0a0a0a',
            light: '#1f2937',
            dark: '#000000',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#f4f4f5',
            light: '#ffffff',
            dark: '#e4e4e7',
            contrastText: '#18181b',
        },
        gold: {
            main: '#D4AF37',
            light: '#FFE57F',
            dark: '#B4941F',
            contrastText: '#000000',
        },
        error: {
            main: '#ef4444',
            contrastText: '#ffffff',
        },
        background: {
            default: '#f8f9fa',
            paper: '#ffffff',
        },
        text: {
            primary: '#111827',
            secondary: '#6b7280',
        },
        divider: '#e5e7eb',
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
        h2: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
        h3: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
        h4: { fontFamily: '"Inter", sans-serif', fontWeight: 700, letterSpacing: '-0.02em' },
        h5: { fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '-0.01em' },
        h6: { fontFamily: '"Inter", sans-serif', fontWeight: 600, letterSpacing: '-0.01em' },
        subtitle1: { fontFamily: '"Inter", sans-serif', fontWeight: 500 },
        body1: { fontFamily: '"Inter", sans-serif', color: '#374151' },
        body2: { fontFamily: '"Inter", sans-serif', color: '#4b5563' },
        button: { fontFamily: '"Inter", sans-serif', textTransform: 'none', fontWeight: 500 },
    },
    shape: {
        borderRadius: 4,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                    padding: '8px 16px',
                },
                contained: {
                    border: '1px solid transparent',
                },
                outlined: {
                    borderColor: '#e5e7eb',
                    color: '#374151',
                    '&:hover': {
                        backgroundColor: '#f9fafb',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
                elevation1: { boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' },
                elevation2: { boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                },
            },
        },
        MuiTableHead: {
            styleOverrides: {
                root: {
                    '& th': {
                        backgroundColor: '#f9fafb',
                        color: '#6b7280',
                        fontWeight: 500,
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        borderBottom: '1px solid #e5e7eb',
                    },
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: '1px solid #f3f4f6',
                    padding: '16px 24px',
                },
            },
        },
        MuiAvatar: {
            styleOverrides: {
                root: {
                    fontWeight: 600,
                    fontSize: '0.875rem',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    fontWeight: 500,
                    height: 24,
                },
            },
        },
    },
});

export default theme;
