'use client';

import { Box, Container, Grid, Typography } from '@mui/material';
import { useTranslation } from '@/contexts/LanguageContext';
import { stats } from '@/data';

export default function Stats() {
  const t = useTranslation();

  const AnimatedNumber = ({ value, suffix, label }: { value: number; suffix?: string; label: string }) => {
    return (
      <Box sx={{ textAlign: 'center' }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {value}
          {suffix}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mt: 1,
            fontWeight: 600,
            color: 'text.primary',
          }}
        >
          {label}
        </Typography>
      </Box>
    );
  };

  const getStatLabel = (index: number) => {
    const labels = [
      t('stats.models'),
      t('stats.labs'),
      t('stats.comparisons'),
      t('stats.useCases'),
    ];
    return labels[index] || '';
  };

  return (
    <Box
      sx={{
        py: 6,
        bgcolor: 'white',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={stat.label}>
              <AnimatedNumber
                value={stat.value}
                suffix={stat.suffix}
                label={getStatLabel(index)}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}