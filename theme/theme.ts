'use client';

import { createTheme, ThemeOptions, Shadows } from '@mui/material/styles';

// Modern light theme for NexusAI
const getDesignTokens = (): ThemeOptions => {
  const shadows: Shadows = [
    'none',
    '0px 1px 2px rgba(0, 0, 0, 0.05)',
    '0px 2px 4px rgba(0, 0, 0, 0.05)',
    '0px 4px 8px rgba(0, 0, 0, 0.05)',
    '0px 8px 16px rgba(0, 0, 0, 0.05)',
    '0px 12px 24px rgba(0, 0, 0, 0.05)',
    '0px 16px 32px rgba(0, 0, 0, 0.05)',
    '0px 20px 40px rgba(0, 0, 0, 0.05)',
    '0px 24px 48px rgba(0, 0, 0, 0.05)',
    '0px 28px 56px rgba(0, 0, 0, 0.05)',
    '0px 32px 64px rgba(0, 0, 0, 0.05)',
    '0px 36px 72px rgba(0, 0, 0, 0.05)',
    '0px 40px 80px rgba(0, 0, 0, 0.05)',
    '0px 44px 88px rgba(0, 0, 0, 0.05)',
    '0px 48px 96px rgba(0, 0, 0, 0.05)',
    '0px 52px 104px rgba(0, 0, 0, 0.05)',
    '0px 56px 112px rgba(0, 0, 0, 0.05)',
    '0px 60px 120px rgba(0, 0, 0, 0.05)',
    '0px 64px 128px rgba(0, 0, 0, 0.05)',
    '0px 68px 136px rgba(0, 0, 0, 0.05)',
    '0px 72px 144px rgba(0, 0, 0, 0.05)',
    '0px 76px 152px rgba(0, 0, 0, 0.05)',
    '0px 80px 160px rgba(0, 0, 0, 0.05)',
    '0px 84px 168px rgba(0, 0, 0, 0.05)',
    '0px 88px 176px rgba(0, 0, 0, 0.05)',
  ];

  return {
    palette: {
      mode: 'light',
      primary: {
        main: '#ff6b3d',
        light: '#ff8b66',
        dark: '#e5552b',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#16c79a',
        light: '#4edbb8',
        dark: '#0fa77f',
        contrastText: '#ffffff',
      },
      background: {
        default: '#fffaf6',
        paper: '#ffffff',
      },
      text: {
        primary: '#0f172a',
        secondary: '#475569',
      },
      divider: '#f1dfd3',
      grey: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
      },
      success: {
        main: '#10b981',
        light: '#34d399',
        dark: '#059669',
      },
      error: {
        main: '#ef4444',
        light: '#f87171',
        dark: '#dc2626',
      },
      warning: {
        main: '#f59e0b',
        light: '#fbbf24',
        dark: '#d97706',
      },
      info: {
        main: '#14b8a6',
        light: '#2dd4bf',
        dark: '#0f766e',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: '3rem',
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontSize: '2.25rem',
        fontWeight: 600,
        lineHeight: 1.3,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      h4: {
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      h5: {
        fontSize: '1.125rem',
        fontWeight: 600,
        lineHeight: 1.5,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.5,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.6,
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.6,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 18,
    },
    shadows,
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 14,
            padding: '12px 24px',
            fontSize: '0.9375rem',
            transition: 'transform 200ms ease, box-shadow 250ms ease, background-color 200ms ease',
            willChange: 'transform',
          },
          contained: {
            boxShadow: '0 10px 22px rgba(255, 107, 61, 0.25)',
            '&:hover': {
              boxShadow: '0 14px 28px rgba(255, 107, 61, 0.34)',
              transform: 'translateY(-1px)',
            },
          },
          outlined: {
            borderWidth: 1.5,
            '&:hover': {
              borderWidth: 1.5,
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.96) 100%)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.07)',
            border: '1px solid',
            borderColor: 'rgba(148, 163, 184, 0.2)',
            transition: 'transform 280ms ease, box-shadow 320ms ease, border-color 200ms ease',
            animation: 'slideUpFade 0.45s ease-out both',
            willChange: 'transform',
            '&:hover': {
              boxShadow: '0 16px 38px rgba(15, 23, 42, 0.12)',
              transform: 'translateY(-4px)',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            borderRadius: 8,
            transition: 'transform 180ms ease, background-color 180ms ease',
            '&:hover': {
              transform: 'translateY(-1px)',
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              transition: 'all 0.2s ease',
              '&:hover': {
                boxShadow: '0 0 0 3px rgba(255, 107, 61, 0.12)',
              },
              '&.Mui-focused': {
                boxShadow: '0 0 0 3px rgba(255, 107, 61, 0.2)',
              },
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: 'none',
            backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid',
            borderColor: 'divider',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            transition: 'transform 250ms ease, box-shadow 300ms ease',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            transition: 'all 220ms ease',
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            animation: 'scaleIn 0.22s ease-out both',
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: {
            paddingLeft: 24,
            paddingRight: 24,
            animation: 'fadeIn 0.35s ease-out both',
            '@media (max-width:600px)': {
              paddingLeft: 16,
              paddingRight: 16,
            },
          },
        },
      },
    },
  };
};

// Create theme
const theme = createTheme(getDesignTokens());

export default theme;