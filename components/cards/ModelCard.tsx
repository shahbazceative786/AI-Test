'use client';

import { Card, CardContent, Box, Typography, Chip, Button, IconButton, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { AIModel } from '@/types';

interface ModelCardProps {
  model: AIModel;
  onClick?: () => void;
  onCompare?: () => void;
  showCompare?: boolean;
}

export default function ModelCard({
  model,
  onClick,
  onCompare,
  showCompare = true,
}: ModelCardProps) {
  const getLabColor = (lab: string) => {
    const colors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error'> = {
      'OpenAI': 'success',
      'Anthropic': 'secondary',
      'Google': 'info',
      'Meta': 'primary',
      'Mistral AI': 'warning',
      'Cohere': 'error',
      'Databricks': 'error',
      'Stability AI': 'warning',
    };
    return colors[lab] || 'primary';
  };

  return (
    <Card
      onClick={onClick}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: onClick ? 'translateY(-8px)' : 'none',
          boxShadow: (theme) =>
            theme.palette.mode === 'light'
              ? '0 20px 40px rgba(99, 102, 241, 0.15)'
              : '0 20px 40px rgba(99, 102, 241, 0.3)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                {model.name}
              </Typography>
              {model.isNew && (
                <Chip label="NEW" color="secondary" size="small" sx={{ fontWeight: 600 }} />
              )}
            </Box>
            <Chip
              label={model.lab}
              size="small"
              color={getLabColor(model.lab)}
              variant="outlined"
            />
          </Box>
          {showCompare && onCompare && (
            <Tooltip title="Add to compare">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onCompare();
                }}
                sx={{
                  bgcolor: 'action.hover',
                  '&:hover': { bgcolor: 'action.selected' },
                }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            minHeight: 60,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {model.description}
        </Typography>

        {/* Pricing */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'primary.main' }}>
            {model.pricing}
          </Typography>
        </Box>

        {/* Features */}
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

        {/* Use Cases */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
          {model.useCases.slice(0, 2).map((useCase) => (
            <Chip
              key={useCase}
              label={useCase}
              size="small"
              color="secondary"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          ))}
        </Box>

        {/* Action Button */}
        <Button
          variant="outlined"
          fullWidth
          endIcon={<OpenInNewIcon />}
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
          sx={{ mt: 'auto' }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}