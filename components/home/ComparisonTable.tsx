'use client';

import { Box, Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Typography, Tooltip } from '@mui/material';
import { SectionTitle } from '@/components/ui';
import { comparisonModels } from '@/data';

export default function ComparisonTable() {
  return (
    <Box id="compare" sx={{ py: 8 }}>
      <Container maxWidth="xl">
        <SectionTitle
          title="Model Comparison"
          subtitle="Compare pricing and features across top AI models"
        />

        <TableContainer
          component={Paper}
          sx={{
            overflowX: 'auto',
            boxShadow: (theme) =>
              theme.palette.mode === 'light'
                ? '0 16px 32px rgba(15,23,42,0.08)'
                : '0 4px 20px rgba(0,0,0,0.4)',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Table sx={{ minWidth: 800 }}>
            <TableHead>
              <TableRow sx={{ bgcolor: '#ff6b3d' }}>
                <TableCell sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Model
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Lab
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Input Price
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Output Price
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Context
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Features
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {comparisonModels.map((model, index) => (
                <TableRow
                  key={model.id}
                  sx={{
                    '&:last-child td, &:last-child th': { border: 0 },
                    '&:hover': { bgcolor: 'action.hover' },
                    bgcolor: (theme) =>
                      index % 2 === 0
                        ? 'background.paper'
                        : theme.palette.mode === 'light'
                        ? 'grey.50'
                        : 'grey.900',
                  }}
                >
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {model.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={model.lab}
                      size="small"
                      variant="outlined"
                      color="primary"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {model.pricing.input}
                    </Typography>
                    {model.pricing.notes && (
                      <Typography variant="caption" color="text.secondary">
                        {model.pricing.notes}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{model.pricing.output}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{model.context}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {model.features.slice(0, 2).map((feature) => (
                        <Chip
                          key={feature}
                          label={feature}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      ))}
                      {model.features.length > 2 && (
                        <Tooltip title={model.features.slice(2).join(', ')}>
                          <Chip
                            label={`+${model.features.length - 2}`}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.7rem' }}
                          />
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
}