'use client';

import { ReactNode } from 'react';
import { Box } from '@mui/material';

interface ContainerProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
  sx?: object;
}

export default function Container({
  children,
  maxWidth = 'xl',
  sx,
  ...props
}: ContainerProps) {
  const getMaxWidth = () => {
    switch (maxWidth) {
      case 'sm':
        return 600;
      case 'md':
        return 900;
      case 'lg':
        return 1200;
      case 'xl':
      default:
        return 1536;
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: getMaxWidth(),
        mx: 'auto',
        px: { xs: 2, sm: 3, md: 4 },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}