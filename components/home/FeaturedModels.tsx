'use client';

import { Box, Container, Grid, Chip } from '@mui/material';
import { SectionTitle, ModelCard } from '@/components/ui';
import { featuredModels, models } from '@/data';
import { useState } from 'react';

export default function FeaturedModels() {
  const [showAll, setShowAll] = useState(false);

  const displayedModels = showAll ? models : featuredModels;

  return (
    <Box id="models" sx={{ py: 8 }}>
      <Container maxWidth="xl">
        <SectionTitle
          title="Featured AI Models"
          subtitle="Discover the most powerful AI models from leading labs"
        />

        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', gap: 1 }}>
          <Chip
            label="All"
            variant={showAll ? 'filled' : 'outlined'}
            color="primary"
            onClick={() => setShowAll(true)}
            clickable
          />
          <Chip
            label="Featured"
            variant={!showAll ? 'filled' : 'outlined'}
            color="primary"
            onClick={() => setShowAll(false)}
            clickable
          />
        </Box>

        <Grid container spacing={3}>
          {displayedModels.map((model) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={model.id}>
              <ModelCard model={model} />
            </Grid>
          ))}
        </Grid>

        {!showAll && models.length > featuredModels.length && (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Chip
              label={`View All ${models.length} Models`}
              variant="outlined"
              color="primary"
              onClick={() => setShowAll(true)}
              clickable
            />
          </Box>
        )}
      </Container>
    </Box>
  );
}