'use client';

import { useState, useCallback } from 'react';
import { Box, TextField, InputAdornment, IconButton, CircularProgress } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  onChange?: (query: string) => void;
  debounce?: number;
  loading?: boolean;
  defaultValue?: string;
}

export default function SearchBar({
  placeholder = 'Search...',
  onSearch,
  onChange,
  debounce = 300,
  loading = false,
  defaultValue = '',
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  const handleChange = useCallback(
    (newValue: string) => {
      setValue(newValue);
      onChange?.(newValue);

      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      const timer = setTimeout(() => {
        onSearch(newValue);
      }, debounce);

      setDebounceTimer(timer);
    },
    [debounce, onSearch, onChange, debounceTimer]
  );

  const handleClear = useCallback(() => {
    setValue('');
    onChange?.('');
    onSearch('');
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
  }, [onSearch, onChange, debounceTimer]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      onSearch(value);
    },
    [value, onSearch, debounceTimer]
  );

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      <TextField
        fullWidth
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {loading ? (
                <CircularProgress size={20} />
              ) : (
                <SearchIcon color="action" />
              )}
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment position="end">
              <IconButton onClick={handleClear} edge="end" size="small">
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 3,
            bgcolor: 'background.paper',
          },
        }}
      />
    </Box>
  );
}