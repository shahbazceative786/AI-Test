'use client';

import { Button as MuiButton, ButtonProps as MuiButtonProps, CircularProgress } from '@mui/material';
import { ReactNode } from 'react';
import { Theme } from '@mui/material/styles';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gradient';
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
  type?: 'button' | 'submit' | 'reset';
  sx?: MuiButtonProps['sx'];
  className?: string;
}

export default function Button({
  variant = 'primary',
  loading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  fullWidth,
  size = 'medium',
  type = 'button',
  onClick,
  sx,
  className,
}: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          '&:hover': {
            bgcolor: 'primary.dark',
            boxShadow: '0 12px 24px rgba(255, 107, 61, 0.34)',
          },
        };
      case 'secondary':
        return {
          bgcolor: 'secondary.main',
          color: 'secondary.contrastText',
          '&:hover': {
            bgcolor: 'secondary.dark',
            boxShadow: '0 12px 24px rgba(22, 199, 154, 0.3)',
          },
        };
      case 'ghost':
        return {
          bgcolor: 'transparent',
          color: 'text.primary',
          border: '1px solid',
          borderColor: 'divider',
          '&:hover': {
            bgcolor: 'action.hover',
            borderColor: 'primary.main',
          },
        };
      case 'gradient':
        return {
          background: (theme: Theme) =>
            theme.palette.mode === 'light'
              ? 'linear-gradient(135deg, #ff6b3d 0%, #16c79a 100%)'
              : 'linear-gradient(135deg, #ff8b66 0%, #16c79a 100%)',
          color: 'white',
          '&:hover': {
            boxShadow: '0 14px 28px rgba(255, 107, 61, 0.35)',
          },
        };
      default:
        return {};
    }
  };

  return (
    <MuiButton
      type={type}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : leftIcon}
      endIcon={rightIcon}
      onClick={onClick}
      fullWidth={fullWidth}
      size={size}
      className={className}
      sx={{
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: 2,
        px: 3,
        py: 1.5,
        minWidth: 100,
        transition: 'all 0.2s ease-in-out',
        ...getVariantStyles(),
        ...sx,
      }}
    >
      {children}
    </MuiButton>
  );
}