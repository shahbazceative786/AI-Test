'use client';

import { Box, Typography, Button, Container } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from '@/contexts/LanguageContext';

export default function Hero() {
  const t = useTranslation();

  const scrollToModels = () => {
    const element = document.querySelector('#models');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 8, md: 12 },
        pb: { xs: 8, md: 12 },
        background: 'linear-gradient(180deg, #fffaf6 0%, #fff3ea 46%, #fff0e6 100%)',
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(255, 107, 61, 0.2) 0%, rgba(229, 85, 43, 0.12) 100%)',
          filter: 'blur(60px)',
          animation: 'floatSlow 7s ease-in-out infinite',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(22, 199, 154, 0.18) 0%, rgba(255, 107, 61, 0.1) 100%)',
          filter: 'blur(60px)',
          animation: 'floatSlow 9s ease-in-out infinite',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center' }}>
          {/* Badge */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: 10,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: 'divider',
              mb: 3,
                boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: '#10b981',
                animation: 'pulse 2s infinite',
                '@keyframes pulse': {
                  '0%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                  '100%': { opacity: 1 },
                },
              }}
            />
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              150+ AI Models Available
            </Typography>
          </Box>

          {/* Title */}
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
              mb: 2,
              lineHeight: 1.1,
              color: 'text.primary',
            }}
          >
            {t('hero.title')}{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #ff6b3d 0%, #16c79a 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('hero.titleHighlight')}
            </Box>
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="h5"
            sx={{
              color: 'text.secondary',
              fontWeight: 400,
              mb: 4,
              maxWidth: 700,
              mx: 'auto',
              fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
            }}
          >
            {t('hero.subtitle')}
          </Typography>

          {/* CTA Buttons */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={scrollToModels}
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                borderRadius: 2,
                background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
                boxShadow: '0 14px 28px rgba(255, 107, 61, 0.32)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #e5552b 0%, #cc4318 100%)',
                  boxShadow: '0 16px 32px rgba(255, 107, 61, 0.38)',
                },
              }}
            >
              {t('hero.exploreModels')}
            </Button>

            <Button
              variant="outlined"
              size="large"
              href="/marketplace"
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                borderRadius: 2,
                borderColor: 'divider',
                color: 'text.primary',
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: 'primary.50',
                },
              }}
            >
              {t('hero.comparePricing')}
            </Button>
          </Box>

          {/* Trust badges */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              justifyContent: 'center',
              gap: { xs: 2, sm: 4 },
              mt: 6,
            }}
          >
            {[
              { icon: '🚀', text: 'Fast & Reliable' },
              { icon: '🔒', text: 'Secure & Private' },
              { icon: '⚡', text: 'Real-time Updates' },
            ].map((item) => (
              <Box
                key={item.text}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  color: 'text.secondary',
                }}
              >
                <Box sx={{ fontSize: '1.25rem' }}>{item.icon}</Box>
                <Typography variant="body2">{item.text}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}