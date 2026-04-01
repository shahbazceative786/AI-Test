'use client';

import { Box, Container, Chip, Typography } from '@mui/material';
import { budgetCategories } from '@/data';
import { useState } from 'react';

export default function BudgetFilters() {
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);

  const handleBudgetClick = (budgetId: string) => {
    setSelectedBudget(selectedBudget === budgetId ? null : budgetId);
  };

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
            Filter by Budget
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Find models that fit your budget
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 2,
          }}
        >
          {budgetCategories.map((budget) => (
            <Chip
              key={budget.id}
              label={`${budget.name} (${budget.range})`}
              variant={selectedBudget === budget.id ? 'filled' : 'outlined'}
              color="primary"
              onClick={() => handleBudgetClick(budget.id)}
              clickable
              sx={{
                px: 1,
                py: 2.5,
                fontSize: '0.9rem',
                fontWeight: selectedBudget === budget.id ? 600 : 400,
                transition: 'all 0.2s ease-in-out',
                borderRadius: 99,
                borderColor: selectedBudget === budget.id ? 'primary.main' : 'divider',
                bgcolor: selectedBudget === budget.id ? 'rgba(255,107,61,0.08)' : 'transparent',
                '&:hover': {
                  transform: 'translateY(-2px)',
                },
              }}
            />
          ))}
        </Box>

        {selectedBudget && (
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              {budgetCategories.find((b) => b.id === selectedBudget)?.description}
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}