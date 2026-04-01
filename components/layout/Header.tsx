'use client';

import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import LanguageSelector from './LanguageSelector';
import { useTranslation } from '@/contexts/LanguageContext';

interface HeaderProps {
  onSignIn?: () => void;
  onSignUp?: () => void;
}

export default function Header({ onSignIn, onSignUp }: HeaderProps) {
  const t = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigationItems = [
    { label: t('nav.chatHub'), href: '/dashboard' },
    { label: t('nav.marketplace'), href: '/marketplace' },
    { label: t('nav.discover'), href: '/discover' },
    { label: t('nav.agents'), href: '/agents' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 280 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          🤖 NexusAI
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ px: 2 }}>
        {navigationItems.map((item) => (
          <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component="a"
              href={item.href}
              sx={{
                borderRadius: 2,
                '&:hover': {
                  bgcolor: 'primary.50',
                  color: 'primary.main',
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider', mt: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          href="/signin"
          sx={{
            mb: 1.5,
            borderRadius: 2,
            py: 1,
          }}
        >
          {t('nav.signIn')}
        </Button>
        <Button
          fullWidth
          variant="contained"
          href="/signup"
          sx={{
            borderRadius: 2,
            py: 1,
            background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
          }}
        >
          {t('nav.getStarted')}
        </Button>
      </Box>

      <Box sx={{ p: 2 }}>
        <LanguageSelector />
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
          {/* Logo */}
          <Box
            component="a"
            href="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              textDecoration: 'none',
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 22px rgba(255, 107, 61, 0.35)',
              }}
            >
              <SmartToyIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              NexusAI
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {navigationItems.map((item) => (
                <Button
                  key={item.href}
                  href={item.href}
                  sx={{
                    color: 'text.secondary',
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 2,
                    borderRadius: 2,
                    '&:hover': {
                      bgcolor: 'primary.50',
                      color: 'primary.main',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Right Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {/* Language Selector */}
            {!isMobile && <LanguageSelector />}

            {/* Auth Buttons */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Button
                  href="/signin"
                  sx={{
                    color: 'text.primary',
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 2,
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {t('nav.signIn')}
                </Button>
                <Button
                  href="/signup"
                  variant="contained"
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 3,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
                    boxShadow: '0 10px 22px rgba(255, 107, 61, 0.32)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #e5552b 0%, #cc4318 100%)',
                      boxShadow: '0 14px 28px rgba(255, 107, 61, 0.38)',
                    },
                  }}
                >
                  {t('nav.getStarted')}
                </Button>
              </Box>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                edge="end"
                onClick={handleDrawerToggle}
                sx={{ color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: { width: 280 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}