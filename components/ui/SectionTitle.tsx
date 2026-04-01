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
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h2"
        align={align}
        sx={{
          fontWeight: 700,
          fontSize: { xs: '2rem', md: '2.5rem' },
          mb: subtitle ? 2 : 0,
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