'use client';

import { Box, Container, Typography, Grid, Chip, Tabs, Tab, Card, CardContent } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from '@/contexts/LanguageContext';
import { models } from '@/data';
import { ModelCard } from '@/components/cards';

export default function DiscoverPage() {
  const t = useTranslation();
  const [activeTab, setActiveTab] = useState(0);

  const newModels = models.filter((m) => m.isNew);
  const featuredModels = models.filter((m) => m.isFeatured);

  const categories = [
    { label: 'All New', value: 'all' },
    { label: 'Chat Models', value: 'chat' },
    { label: 'Code Models', value: 'coding' },
    { label: 'Vision Models', value: 'vision' },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Chip
          label="🚀 Latest Releases"
          color="primary"
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <Typography
          variant="h2"
          sx={{
            fontWeight: 700,
            mb: 2,
            background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 50%, #16c79a 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {t('discover.title')}
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          {t('discover.subtitle')}
        </Typography>
      </Box>

      {/* Tabs */}
      <Box sx={{ mb: 4 }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            mb: 3,
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '1rem',
            },
          }}
        >
          {categories.map((category, index) => (
            <Tab key={category.value} label={category.label} value={index} />
          ))}
        </Tabs>
      </Box>

      {/* New Releases */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          {t('discover.newReleases')}
        </Typography>
        <Grid container spacing={3}>
          {newModels.slice(0, 4).map((model) => (
            <Grid item xs={12} sm={6} md={3} key={model.id}>
              <ModelCard model={model} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Featured Models */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          {t('discover.featured')}
        </Typography>
        <Grid container spacing={3}>
          {featuredModels.map((model) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={model.id}>
              <ModelCard model={model} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Trending Models */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          {t('discover.trending')}
        </Typography>
        <Grid container spacing={3}>
          {models.slice(0, 6).map((model, index) => (
            <Grid item xs={12} sm={6} md={4} key={model.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                {index < 3 && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -8,
                      right: 16,
                      bgcolor: 'primary.main',
                      color: 'white',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    #{index + 1} Trending
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {model.name}
                  </Typography>
                  <Chip label={model.lab} size="small" variant="outlined" sx={{ mb: 1.5 }} />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {model.description}
                  </Typography>
                  <Typography variant="subtitle2" color="primary" sx={{ mt: 1.5 }}>
                    {model.pricing}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Coming Soon */}
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          {t('discover.comingSoon')}
        </Typography>
        <Grid container spacing={3}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item}>
              <Card
                sx={{
                  height: '100%',
                  background: 'linear-gradient(135deg, #ffefe6 0%, #e8fff6 100%)',
                  border: '1px dashed',
                  borderColor: 'primary.light',
                }}
              >
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
                    Coming Soon
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Exciting new models are on the way
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}