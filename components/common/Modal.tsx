'use client';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogProps,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { ReactNode } from 'react';

interface ModalProps extends Omit<DialogProps, 'title'> {
  title?: string | ReactNode;
  subtitle?: string;
  actions?: ReactNode;
  showCloseButton?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export default function Modal({
  title,
  subtitle,
  actions,
  showCloseButton = true,
  size = 'md',
  children,
  onClose,
  ...props
}: ModalProps) {
  const getMaxWidth = () => {
    switch (size) {
      case 'sm':
        return 'sm';
      case 'md':
        return 'md';
      case 'lg':
        return 'lg';
      case 'xl':
        return 'xl';
      case 'full':
        return false;
      default:
        return 'md';
    }
  };

  return (
    <Dialog
      onClose={onClose}
      fullWidth
      maxWidth={getMaxWidth()}
      PaperProps={{
        sx: {
          borderRadius: 3,
          maxHeight: size === 'full' ? '100vh' : '90vh',
          m: { xs: 1, sm: 2 },
        },
      }}
      {...props}
    >
      {(title || showCloseButton) && (
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            pb: subtitle ? 0 : 2,
          }}
        >
          <Box>
            {typeof title === 'string' ? (
              <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                {title}
              </Typography>
            ) : (
              title
            )}
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {showCloseButton && onClose && (
            <IconButton
              onClick={() => onClose({}, 'backdropClick')}
              sx={{
                ml: 2,
                mr: -1,
                mt: -0.5,
              }}
            >
              <CloseIcon />
            </IconButton>
          )}
        </DialogTitle>
      )}

      <DialogContent sx={{ pt: subtitle ? 3 : 0 }}>{children}</DialogContent>

      {actions && <DialogActions sx={{ px: 3, py: 2 }}>{actions}</DialogActions>}
    </Dialog>
  );
}