'use client';

import { Box, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  itemsPerPage?: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage = 12,
}: PaginationProps) {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages;
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
        py: 3,
      }}
    >
      {/* Previous Button */}
      <IconButton
        onClick={handlePrevious}
        disabled={currentPage === 1}
        size="small"
        sx={{
          bgcolor: 'background.paper',
          border: 1,
          borderColor: 'divider',
        }}
      >
        <ChevronLeftIcon />
      </IconButton>

      {/* Page Numbers */}
      {getPageNumbers().map((page, index) => (
        typeof page === 'number' ? (
          <IconButton
            key={index}
            onClick={() => onPageChange(page)}
            sx={{
              minWidth: 36,
              height: 36,
              bgcolor: currentPage === page ? 'primary.main' : 'background.paper',
              color: currentPage === page ? 'primary.contrastText' : 'text.primary',
              border: 1,
              borderColor: currentPage === page ? 'primary.main' : 'divider',
              '&:hover': {
                bgcolor: currentPage === page ? 'primary.dark' : 'action.hover',
              },
            }}
          >
            {page}
          </IconButton>
        ) : (
          <Typography key={index} color="text.secondary" sx={{ px: 1 }}>
            {page}
          </Typography>
        )
      ))}

      {/* Next Button */}
      <IconButton
        onClick={handleNext}
        disabled={currentPage === totalPages}
        size="small"
        sx={{
          bgcolor: 'background.paper',
          border: 1,
          borderColor: 'divider',
        }}
      >
        <ChevronRightIcon />
      </IconButton>

      {/* Total Items Info */}
      {totalItems !== undefined && (
        <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
          Showing {(currentPage - 1) * itemsPerPage + 1} -{' '}
          {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
        </Typography>
      )}
    </Box>
  );
}