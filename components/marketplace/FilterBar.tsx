'use client';

import { useState } from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  SelectChangeEvent,
  Typography,
  IconButton,
  Collapse,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { labs, useCases, budgetCategories } from '@/data';
import { useMarketplace } from '@/contexts';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

export default function FilterBar() {
  const [expanded, setExpanded] = useState(true);
  const { filters, toggleLab, toggleUseCase, setBudget, setSort, resetFilters } = useMarketplace();

  const handleSortChange = (event: SelectChangeEvent) => {
    const [sortBy, sortOrder] = event.target.value.split('-') as [
      'name' | 'pricing' | 'context',
      'asc' | 'desc'
    ];
    setSort(sortBy, sortOrder);
  };

  return (
    <Box sx={{ mb: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterListIcon color="primary" />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Filters
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton size="small" onClick={() => setExpanded(!expanded)}>
            <ExpandMoreIcon
              sx={{
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}
            />
          </IconButton>
        </Box>
      </Box>

      <Collapse in={expanded}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'flex-start' }}>
          {/* Lab Filter */}
          <FormControl sx={{ minWidth: 200 }} size="small">
            <InputLabel>Labs</InputLabel>
            <Select
              multiple
              value={filters.labs}
              onChange={(e) => {
                const value = e.target.value as string[];
                // Toggle each lab
                value.forEach((lab) => toggleLab(lab));
              }}
              input={<OutlinedInput label="Labs" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
              MenuProps={MenuProps}
            >
              {labs.map((lab) => (
                <MenuItem key={lab.id} value={lab.name}>
                  {lab.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Use Case Filter */}
          <FormControl sx={{ minWidth: 200 }} size="small">
            <InputLabel>Use Cases</InputLabel>
            <Select
              multiple
              value={filters.useCases}
              input={<OutlinedInput label="Use Cases" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
              MenuProps={MenuProps}
            >
              {useCases.map((uc) => (
                <MenuItem
                  key={uc.id}
                  value={uc.id}
                  onClick={() => toggleUseCase(uc.id)}
                >
                  {uc.icon} {uc.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Budget Filter */}
          <FormControl sx={{ minWidth: 150 }} size="small">
            <InputLabel>Budget</InputLabel>
            <Select
              value={filters.budget || ''}
              onChange={(e) => setBudget(e.target.value as string | null)}
              input={<OutlinedInput label="Budget" />}
            >
              <MenuItem value="">All Budgets</MenuItem>
              {budgetCategories.map((budget) => (
                <MenuItem key={budget.id} value={budget.id}>
                  {budget.name} ({budget.range})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Sort */}
          <FormControl sx={{ minWidth: 180 }} size="small">
            <InputLabel>Sort By</InputLabel>
            <Select
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={handleSortChange}
              input={<OutlinedInput label="Sort By" />}
            >
              <MenuItem value="name-asc">Name (A-Z)</MenuItem>
              <MenuItem value="name-desc">Name (Z-A)</MenuItem>
              <MenuItem value="pricing-asc">Price (Low to High)</MenuItem>
              <MenuItem value="pricing-desc">Price (High to Low)</MenuItem>
              <MenuItem value="context-asc">Context (Smallest)</MenuItem>
              <MenuItem value="context-desc">Context (Largest)</MenuItem>
            </Select>
          </FormControl>

          {/* Reset Button */}
          <Chip
            label="Reset Filters"
            variant="outlined"
            onClick={resetFilters}
            sx={{ mt: 0.5 }}
          />
        </Box>
      </Collapse>
    </Box>
  );
}