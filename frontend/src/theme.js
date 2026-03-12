import { createTheme } from '@mui/material/styles';

const baseTypography = {
  fontFamily: '"DM Sans", sans-serif',
  h1: { fontFamily: '"Syne", sans-serif', fontWeight: 800 },
  h2: { fontFamily: '"Syne", sans-serif', fontWeight: 700 },
  h3: { fontFamily: '"Syne", sans-serif', fontWeight: 700 },
  h4: { fontFamily: '"Syne", sans-serif', fontWeight: 600 },
  h5: { fontFamily: '"Syne", sans-serif', fontWeight: 600 },
  h6: { fontFamily: '"Syne", sans-serif', fontWeight: 600 },
  button: { fontFamily: '"Syne", sans-serif', fontWeight: 600, textTransform: 'none', letterSpacing: '0.02em' },
};

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7C5CFC', light: '#9B7FFF', dark: '#5B3FDB' },
    secondary: { main: '#FC5C7D', light: '#FF7A9A', dark: '#D43F60' },
    background: { default: '#0A0A0F', paper: '#111118' },
    surface: { main: '#16161F' },
    success: { main: '#5CFC9A' },
    warning: { main: '#FCC85C' },
    error: { main: '#FC5C5C' },
    text: { primary: '#F0EFF8', secondary: '#8885A6' },
    divider: 'rgba(124,92,252,0.12)',
  },
  typography: baseTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #16161F 0%, #1A1A25 100%)',
          border: '1px solid rgba(124,92,252,0.1)',
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #7C5CFC, #9B7FFF)',
          '&:hover': { background: 'linear-gradient(135deg, #5B3FDB, #7C5CFC)' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': { borderColor: '#7C5CFC' },
            '&.Mui-focused fieldset': { borderColor: '#7C5CFC' },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: 'linear-gradient(135deg, #16161F 0%, #1A1A25 100%)',
          border: '1px solid rgba(124,92,252,0.2)',
        },
      },
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#7C5CFC', light: '#9B7FFF', dark: '#5B3FDB' },
    secondary: { main: '#FC5C7D', light: '#FF7A9A', dark: '#D43F60' },
    background: { default: '#F4F3FF', paper: '#FFFFFF' },
    success: { main: '#2ECC71' },
    warning: { main: '#F39C12' },
    error: { main: '#E74C3C' },
    text: { primary: '#1A1830', secondary: '#6B6895' },
    divider: 'rgba(124,92,252,0.15)',
  },
  typography: baseTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: '#FFFFFF',
          border: '1px solid rgba(124,92,252,0.12)',
          boxShadow: '0 2px 20px rgba(124,92,252,0.08)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, padding: '8px 20px' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #7C5CFC, #9B7FFF)',
          '&:hover': { background: 'linear-gradient(135deg, #5B3FDB, #7C5CFC)' },
        },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { border: '1px solid rgba(124,92,252,0.2)' } },
    },
  },
});
