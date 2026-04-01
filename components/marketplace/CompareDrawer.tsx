'use client';

import {
  Box,
  Drawer,
  Typography,
  IconButton,
  Chip,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import { AIModel } from '@/types';

interface CompareDrawerProps {
  models: AIModel[];
  open: boolean;
  onClose: () => void;
  onRemove: (modelId: string) => void;
}

export default function CompareDrawer({
  models,
  open,
  onClose,
  onRemove,
}: CompareDrawerProps) {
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

  if (models.length === 0) return null;

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          height: '50vh',
          borderRadius: '16px 16px 0 0',
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Compare Models ({models.length}/4)
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Comparison Table */}
        <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, bgcolor: 'action.hover' }}>
                  Feature
                </TableCell>
                {models.map((model) => (
                  <TableCell
                    key={model.id}
                    sx={{ fontWeight: 600, bgcolor: 'action.hover' }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="subtitle2">{model.name}</Typography>
                        <Chip
                          label={model.lab}
                          size="small"
                          color={getLabColor(model.lab)}
                          variant="outlined"
                          sx={{ mt: 0.5 }}
                        />
                      </Box>
                      <IconButton size="small" onClick={() => onRemove(model.id)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {/* Pricing Row */}
              <TableRow>
                <TableCell sx={{ fontWeight: 500 }}>Pricing</TableCell>
                {models.map((model) => (
                  <TableCell key={model.id}>{model.pricing}</TableCell>
                ))}
              </TableRow>

              {/* Features Row */}
              <TableRow>
                <TableCell sx={{ fontWeight: 500 }}>Features</TableCell>
                {models.map((model) => (
                  <TableCell key={model.id}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {model.features.map((feature) => (
                        <Chip
                          key={feature}
                          label={feature}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      ))}
                    </Box>
                  </TableCell>
                ))}
              </TableRow>

              {/* Use Cases Row */}
              <TableRow>
                <TableCell sx={{ fontWeight: 500 }}>Best For</TableCell>
                {models.map((model) => (
                  <TableCell key={model.id}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {model.useCases.map((uc) => (
                        <Chip
                          key={uc}
                          label={uc}
                          size="small"
                          color="secondary"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      ))}
                    </Box>
                  </TableCell>
                ))}
              </TableRow>

              {/* Status Row */}
              <TableRow>
                <TableCell sx={{ fontWeight: 500 }}>Status</TableCell>
                {models.map((model) => (
                  <TableCell key={model.id}>
                    <Chip
                      label={model.isNew ? 'NEW' : 'Stable'}
                      size="small"
                      color={model.isNew ? 'secondary' : 'default'}
                    />
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button variant="outlined" onClick={onClose}>
            Close
          </Button>
          <Button variant="contained" color="primary">
            Export Comparison
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}