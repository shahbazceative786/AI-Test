'use client';

import {
  Box,
  Typography,
  Chip,
  Button,
  Grid,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { Modal } from '@/components/common';
import { AIModel } from '@/types';

interface ModelDetailModalProps {
  model: AIModel | null;
  open: boolean;
  onClose: () => void;
  onTry?: () => void;
  onCompare?: () => void;
}

export default function ModelDetailModal({
  model,
  open,
  onClose,
  onTry,
  onCompare,
}: ModelDetailModalProps) {
  if (!model) return null;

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
    <Modal
      open={open}
      onClose={onClose}
      title={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              bgcolor: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
            }}
          >
            🤖
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              {model.name}
            </Typography>
            <Chip
              label={model.lab}
              size="small"
              color={getLabColor(model.lab)}
              variant="outlined"
              sx={{ mt: 0.5 }}
            />
          </Box>
        </Box>
      }
      subtitle={model.description}
      size="lg"
      actions={
        <Box sx={{ display: 'flex', gap: 1 }}>
          {onCompare && (
            <Button
              variant="outlined"
              startIcon={<CompareArrowsIcon />}
              onClick={onCompare}
            >
              Compare
            </Button>
          )}
          {onTry && (
            <Button
              variant="contained"
              startIcon={<PlayArrowIcon />}
              onClick={onTry}
            >
              Try Model
            </Button>
          )}
        </Box>
      }
    >
      <Grid container spacing={3}>
        {/* Pricing */}
        <Grid item xs={12} md={6}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Pricing
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main' }}>
              {model.pricing}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              per 1M tokens
            </Typography>
          </Box>
        </Grid>

        {/* Use Cases */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Best For
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {model.useCases.map((useCase) => (
              <Chip
                key={useCase}
                label={useCase}
                size="small"
                color="secondary"
                variant="outlined"
              />
            ))}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Divider sx={{ my: 1 }} />
        </Grid>

        {/* Features */}
        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Features
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {model.features.map((feature) => (
              <Chip
                key={feature}
                label={feature}
                size="small"
                variant="outlined"
              />
            ))}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Divider sx={{ my: 1 }} />
        </Grid>

        {/* Description */}
        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Description
          </Typography>
          <Typography variant="body1">{model.description}</Typography>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12}>
          <Box
            sx={{
              display: 'flex',
              gap: 3,
              p: 2,
              bgcolor: 'action.hover',
              borderRadius: 2,
            }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary">
                Context
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {model.features.find((f) => f.includes('context')) || 'Variable'}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Status
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {model.isNew ? 'New Release' : 'Stable'}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Featured
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {model.isFeatured ? 'Yes' : 'No'}
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Modal>
  );
}