'use client';

import { Card as MuiCard, CardProps as MuiCardProps, Box, BoxProps } from '@mui/material';
import { ReactNode, forwardRef } from 'react';

interface CardProps {
  variant?: 'default' | 'elevated' | 'outlined' | 'gradient';
  hoverable?: boolean;
  children: ReactNode;
  onClick?: () => void;
  sx?: MuiCardProps['sx'];
  className?: string;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', hoverable = true, children, sx, onClick, className }, ref) => {
    const getVariantStyles = () => {
      switch (variant) {
        case 'elevated':
          return {
            boxShadow: (theme: { palette: { mode: string } }) =>
              theme.palette.mode === 'light'
                ? '0 8px 24px rgba(0,0,0,0.1)'
                : '0 8px 24px rgba(0,0,0,0.4)',
          };
        case 'outlined':
          return {
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: 'none',
          };
        case 'gradient':
          return {
            background: (theme: { palette: { mode: string } }) =>
              theme.palette.mode === 'light'
                ? 'linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)'
                : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          };
        default:
          return {
            boxShadow: (theme: { palette: { mode: string } }) =>
              theme.palette.mode === 'light'
                ? '0 1px 3px rgba(0,0,0,0.05)'
                : '0 1px 3px rgba(0,0,0,0.3)',
          };
      }
    };

    return (
      <MuiCard
        ref={ref}
        onClick={onClick}
        className={className}
        sx={{
          borderRadius: 3,
          transition: 'all 0.3s ease-in-out',
          ...(hoverable && {
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: (theme: { palette: { mode: string } }) =>
                theme.palette.mode === 'light'
                  ? '0 12px 24px rgba(0,0,0,0.1)'
                  : '0 12px 24px rgba(0,0,0,0.4)',
            },
          }),
          ...getVariantStyles(),
          ...sx,
        }}
      >
        {children}
      </MuiCard>
    );
  }
);

Card.displayName = 'Card';

export default Card;

// Card Section Components
export function CardHeader({ children, sx, ...props }: BoxProps) {
  return (
    <Box
      sx={{
        p: 3,
        borderBottom: '1px solid',
        borderColor: 'divider',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export function CardContent({ children, sx, ...props }: BoxProps) {
  return (
    <Box sx={{ p: 3, ...sx }} {...props}>
      {children}
    </Box>
  );
}

export function CardFooter({ children, sx, ...props }: BoxProps) {
  return (
    <Box
      sx={{
        p: 2,
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'action.hover',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}