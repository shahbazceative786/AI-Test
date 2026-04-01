'use client';

import { Box, Typography, Chip, Divider, List, ListItem, ListItemText } from '@mui/material';
import TokenIcon from '@mui/icons-material/Token';
import SpeedIcon from '@mui/icons-material/Speed';
import MemoryIcon from '@mui/icons-material/Memory';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { AIModel } from '@/types';

interface ModelDetailsPanelProps {
  model: AIModel;
}

export default function ModelDetailsPanel({ model }: ModelDetailsPanelProps) {
  const stats = [
    {
      icon: <TokenIcon fontSize="small" />,
      label: 'Context Window',
      value: model.features.find((f) => f.includes('context')) || 'Variable',
    },
    {
      icon: <SpeedIcon fontSize="small" />,
      label: 'Speed',
      value: model.features.includes('Fast') ? 'Fast' : 'Standard',
    },
    {
      icon: <MemoryIcon fontSize="small" />,
      label: 'Type',
      value: model.isNew ? 'Latest' : 'Stable',
    },
    {
      icon: <AttachMoneyIcon fontSize="small" />,
      label: 'Pricing',
      value: model.pricing,
    },
  ];

  return (
    <Box sx={{ p: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {model.name}
        </Typography>
        <Chip
          label={model.lab}
          size="small"
          color="primary"
          variant="outlined"
          sx={{ mt: 1 }}
        />
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Stats */}
      <List dense disablePadding>
        {stats.map((stat, index) => (
          <ListItem key={index} disablePadding sx={{ mb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'action.hover',
                  color: 'primary.main',
                }}
              >
                {stat.icon}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {stat.value}
                </Typography>
              </Box>
            </Box>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Features */}
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Features
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {model.features.map((feature) => (
            <Chip
              key={feature}
              label={feature}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          ))}
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Use Cases */}
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Use Cases
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {model.useCases.map((useCase) => (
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
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Session Stats */}
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          This Session
        </Typography>
        <List dense disablePadding>
          <ListItem disablePadding>
            <ListItemText
              primary="Messages"
              secondary="0"
              primaryTypographyProps={{ variant: 'body2' }}
              secondaryTypographyProps={{ variant: 'h6', fontWeight: 600 }}
            />
          </ListItem>
          <ListItem disablePadding>
            <ListItemText
              primary="Tokens Used"
              secondary="0"
              primaryTypographyProps={{ variant: 'body2' }}
              secondaryTypographyProps={{ variant: 'h6', fontWeight: 600 }}
            />
          </ListItem>
          <ListItem disablePadding>
            <ListItemText
              primary="Estimated Cost"
              secondary="$0.00"
              primaryTypographyProps={{ variant: 'body2' }}
              secondaryTypographyProps={{ variant: 'h6', fontWeight: 600, color: 'primary.main' }}
            />
          </ListItem>
        </List>
      </Box>
    </Box>
  );
}