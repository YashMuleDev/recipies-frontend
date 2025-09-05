import { createTheme } from '@mui/material/styles';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7B1FA2',
      contrastText: '#fff',
    },
    secondary: {
      main: '#FFA000',
      contrastText: '#fff',
    },
    background: {
      default: '#F5F5F7',
      paper: '#fff',
    },
    text: {
      primary: '#222',
      secondary: '#7B1FA2',
    },
  },
  typography: {
    fontFamily: 'Poppins, Roboto, Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(123,31,162,0.08)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 4px 24px rgba(123,31,162,0.10)',
        },
      },
    },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#B388FF', // Soft purple accent
      contrastText: '#181828',
    },
    secondary: {
      main: '#FFD54F', // Gold accent
      contrastText: '#181828',
    },
    background: {
      default: '#181828', // Deep blue-black
      paper: 'rgba(35,35,43,0.95)', // Glassy card
    },
    text: {
      primary: '#F5F5F7',
      secondary: '#B388FF',
      disabled: '#888',
    },
    divider: 'rgba(255,255,255,0.08)',
  },
  typography: {
    fontFamily: 'Poppins, Roboto, Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(24,24,40,0.95)',
          boxShadow: '0 4px 24px rgba(179,136,255,0.10)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(35,35,43,0.95)',
          backdropFilter: 'blur(6px)',
          border: '1px solid rgba(255,255,255,0.08)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: 'rgba(35,35,43,0.95)',
          boxShadow: '0 8px 32px 0 rgba(123,31,162,0.18)',
          border: '1px solid rgba(179,136,255,0.10)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(179,136,255,0.08)',
          color: '#FFD54F',
          background: 'linear-gradient(90deg, #7B1FA2 0%, #B388FF 100%)',
          '&:hover': {
            background: 'linear-gradient(90deg, #B388FF 0%, #7B1FA2 100%)',
            color: '#FFD54F',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(255,255,255,0.08)',
        },
      },
    },
  },
});

export { lightTheme, darkTheme }; 