'use client';

import { useState, useRef } from 'react';
import { Box, TextField, IconButton, Paper, Typography, Chip, Tooltip } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SmartToyIcon from '@mui/icons-material/SmartToy';

interface ChatInputProps {
  onSend: (message: string) => void;
  onAttach?: (file: File) => void;
  disabled?: boolean;
  placeholder?: string;
  showBranding?: boolean;
}

const suggestions = [
  'Suggest a model for coding',
  'What are free options?',
  'Help me choose',
  'Best for writing',
];

export default function ChatInput({
  onSend,
  onAttach,
  disabled = false,
  placeholder = 'Ask me about AI models...',
  showBranding = true,
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onAttach) {
      onAttach(file);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSend(suggestion);
  };

  return (
    <Box sx={{ p: 2, bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider' }}>
      {/* Quick Suggestions */}
      {showBranding && (
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <AutoAwesomeIcon sx={{ fontSize: 16, color: 'primary.main' }} />
            <Typography variant="caption" color="text.secondary">
              Try asking:
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {suggestions.map((suggestion) => (
              <Chip
                key={suggestion}
                label={suggestion}
                size="small"
                onClick={() => handleSuggestionClick(suggestion)}
                sx={{
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  '&:hover': {
                    bgcolor: '#fff1ea',
                    color: 'primary.main',
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* Input Form */}
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
        {/* File Input (hidden) */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          aria-label="Attach a file"
          title="Attach a file"
          style={{ display: 'none' }}
          accept="image/*,.pdf,.txt"
        />

        {/* Attach Button */}
        {onAttach && (
          <Tooltip title="Attach file">
            <IconButton
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              sx={{ color: 'text.secondary', mb: 0.5 }}
            >
              <AttachFileIcon />
            </IconButton>
          </Tooltip>
        )}

        {/* Text Input */}
        <TextField
          fullWidth
          multiline
          maxRows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              bgcolor: 'grey.50',
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'grey.100',
              },
              '&.Mui-focused': {
                bgcolor: 'white',
                boxShadow: '0 0 0 3px rgba(255, 107, 61, 0.14)',
              },
            },
          }}
        />

        {/* Send Button */}
        <Tooltip title="Send message">
          <IconButton
            type="submit"
            disabled={disabled || !message.trim()}
            sx={{
              width: 48,
              height: 48,
              bgcolor: 'primary.main',
              color: 'white',
              borderRadius: 2,
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'primary.dark',
                transform: 'scale(1.05) translateY(-1px)',
              },
              '&:disabled': {
                bgcolor: 'grey.200',
                color: 'grey.400',
              },
            }}
          >
            <SendIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Branding Footer */}
      {showBranding && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.5,
            mt: 1.5,
          }}
        >
          <SmartToyIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            Powered by NexusAI • Model recommendations engine
          </Typography>
        </Box>
      )}
    </Box>
  );
}