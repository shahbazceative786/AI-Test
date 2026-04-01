'use client';

import { Box, Container, Grid, Card, CardContent, Typography } from '@mui/material';
import { useCases } from '@/data';
import { useState } from 'react';

export default function UseCaseButtons() {
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);

  const handleUseCaseClick = (useCaseId: string) => {
    setSelectedUseCase(selectedUseCase === useCaseId ? null : useCaseId);
  };

  return (
    <Box sx={{ py: 8, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
            Browse by Use Case
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Find AI models optimized for your specific needs
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {useCases.map((useCase) => (
            <Grid item xs={6} sm={4} md={2} key={useCase.id}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease-in-out',
                  border: '1px solid',
                  borderColor: selectedUseCase === useCase.id ? 'primary.main' : 'divider',
                  bgcolor: selectedUseCase === useCase.id ? 'rgba(255,107,61,0.06)' : 'background.paper',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 14px 28px rgba(15,23,42,0.12)',
                  },
                }}
                onClick={() => handleUseCaseClick(useCase.id)}
              >
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h3" sx={{ mb: 1 }}>
                    {useCase.icon}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 0.5 }}
                  >
                    {useCase.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {useCase.modelCount} models
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {selectedUseCase && (
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body1" color="text.secondary">
              {useCases.find((uc) => uc.id === selectedUseCase)?.description}
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}