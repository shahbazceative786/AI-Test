'use client';

import { Box, Grid, Typography, Skeleton } from '@mui/material';
import { AIModel } from '@/types';
import { ModelCard } from '@/components/cards';

interface ModelGridProps {
  models: AIModel[];
  loading?: boolean;
  onModelClick?: (model: AIModel) => void;
  onCompare?: (model: AIModel) => void;
}

export default function ModelGrid({
  models,
  loading = false,
  onModelClick,
  onCompare,
}: ModelGridProps) {
  if (loading) {
    return (
      <Grid container spacing={3}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Box sx={{ p: 2 }}>
              <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
              <Skeleton variant="text" height={32} />
              <Skeleton variant="text" height={24} />
              <Box sx={{ display: 'flex', gap: 0.5, mt: 1 }}>
                <Skeleton variant="rounded" width={60} height={24} />
                <Skeleton variant="rounded" width={60} height={24} />
                <Skeleton variant="rounded" width={60} height={24} />
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    );
  }

  if (models.length === 0) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          No models found matching your criteria
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Try adjusting your filters or search query
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {models.map((model) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={model.id}>
          <ModelCard
            model={model}
            onClick={() => onModelClick?.(model)}
            onCompare={() => onCompare?.(model)}
          />
        </Grid>
      ))}
    </Grid>
  );
}