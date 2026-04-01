'use client';

import { Card, CardContent, Typography, Box, Button } from '@mui/material';
import { AILab } from '@/types';

interface LabCardProps {
  lab: AILab;
}

export default function LabCard({ lab }: LabCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'scale(1.02)',
          boxShadow: (theme) =>
            theme.palette.mode === 'light'
              ? '0 8px 24px rgba(0,0,0,0.12)'
              : '0 8px 24px rgba(0,0,0,0.4)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3, textAlign: 'center' }}>
        {/* Placeholder for lab logo */}
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
            fontSize: '2rem',
          }}
        >
          🏢
        </Box>

        <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1 }}>
          {lab.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, minHeight: 40 }}
        >
          {lab.description}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              bgcolor: 'primary.main',
              color: 'white',
              px: 1.5,
              py: 0.5,
              borderRadius: 2,
            }}
          >
            {lab.modelCount} models
          </Typography>
        </Box>

        <Button
          variant="text"
          size="small"
          sx={{ mt: 2 }}
          href={lab.website}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Website →
        </Button>
      </CardContent>
    </Card>
  );
}