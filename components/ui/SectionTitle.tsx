'use client';

import { Box, Typography, TypographyProps } from '@mui/material';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: TypographyProps['align'];
}

export default function SectionTitle({
  title,
  subtitle,
  align = 'center',
}: SectionTitleProps) {
  return (
    <Box sx={{ mb: 5 }}>
      <Box sx={{ display: 'flex', justifyContent: align === 'center' ? 'center' : 'flex-start', mb: 1.5 }}>
        <Box
          sx={{
            px: 1.5,
            py: 0.5,
            borderRadius: 99,
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: 'primary.main',
            bgcolor: 'rgba(255,107,61,0.1)',
            border: '1px solid rgba(255,107,61,0.2)',
          }}
        >
          CURATED
        </Box>
      </Box>
      <Typography
        variant="h2"
        align={align}
        sx={{
          fontWeight: 700,
          fontSize: { xs: '2rem', md: '2.5rem' },
          mb: subtitle ? 2 : 0,
          lineHeight: 1.2,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          align={align}
          color="text.secondary"
          sx={{ maxWidth: 600, mx: align === 'center' ? 'auto' : 0 }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}