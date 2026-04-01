'use client';

import { Box, Card, CardContent, Chip, Typography, Button } from '@mui/material';
import { AIModel } from '@/types';

interface ModelCardProps {
  model: AIModel;
}

export default function ModelCard({ model }: ModelCardProps) {
  const getLabColor = (lab: string) => {
    const colors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error'> = {
      'OpenAI': 'success',
      'Anthropic': 'secondary',
      'Google': 'info',
      'Meta': 'primary',
      'Mistral AI': 'warning',
      'Cohere': 'error',
    };
    return colors[lab] || 'primary';
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: (theme) =>
            theme.palette.mode === 'light'
              ? '0 20px 40px rgba(255, 107, 61, 0.18)'
              : '0 20px 40px rgba(255, 107, 61, 0.3)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h5" component="h3" sx={{ fontWeight: 600, mb: 0.5 }}>
              {model.name}
            </Typography>
            <Chip
              label={model.lab}
              size="small"
              color={getLabColor(model.lab)}
              variant="outlined"
            />
          </Box>
          {model.isNew && (
            <Chip label="NEW" color="secondary" size="small" sx={{ fontWeight: 600 }} />
          )}
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, minHeight: 60 }}
        >
          {model.description}
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}
          >
            {model.pricing}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
          {model.features.slice(0, 3).map((feature) => (
            <Chip
              key={feature}
              label={feature}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          ))}
          {model.features.length > 3 && (
            <Chip
              label={`+${model.features.length - 3}`}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          )}
        </Box>

        <Button
          variant="outlined"
          fullWidth
          sx={{ mt: 'auto' }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}