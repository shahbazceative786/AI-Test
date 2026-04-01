'use client';

import { useState } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Chip,
  TextField,
  InputAdornment,
  Typography,
  Divider,
  Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AddIcon from '@mui/icons-material/Add';
import StarIcon from '@mui/icons-material/Star';
import BoltIcon from '@mui/icons-material/Bolt';
import FreeBreakfastIcon from '@mui/icons-material/FreeBreakfast';
import { AIModel } from '@/types';
import { useChat } from '@/contexts';

interface SidebarModelsListProps {
  models: AIModel[];
  selectedModel: AIModel | null;
  onSelectModel?: () => void;
}

export default function SidebarModelsList({
  models,
  selectedModel,
  onSelectModel,
}: SidebarModelsListProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>('featured');
  const { setSelectedModel, startNewConversation } = useChat();

  const filteredModels = models.filter(
    (model) =>
      model.name.toLowerCase().includes(search.toLowerCase()) ||
      model.lab.toLowerCase().includes(search.toLowerCase())
  );

  // Categories for quick filtering
  const categories = [
    { id: 'featured', label: 'Featured', icon: <StarIcon fontSize="small" />, filter: (m: AIModel) => m.isFeatured },
    { id: 'new', label: "What's New", icon: <BoltIcon fontSize="small" />, filter: (m: AIModel) => m.isNew },
    { id: 'free', label: 'Free', icon: <FreeBreakfastIcon fontSize="small" />, filter: (m: AIModel) => m.pricing.toLowerCase().includes('free') },
  ];

  const handleModelSelect = (model: AIModel) => {
    setSelectedModel(model);
    startNewConversation();
    onSelectModel?.();
  };

  // Get models by category
  const getCategoryModels = (category: string) => {
    const cat = categories.find((c) => c.id === category);
    if (cat) {
      return filteredModels.filter(cat.filter);
    }
    return filteredModels;
  };

  const activeModels = activeCategory
    ? getCategoryModels(activeCategory)
    : filteredModels;

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
            }}
          >
            🤖
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            NexusAI
          </Typography>
        </Box>

        {/* New Chat Button */}
        <ListItemButton
          onClick={() => {
            setSelectedModel(null);
            startNewConversation();
          }}
          sx={{
            borderRadius: 2,
            bgcolor: 'primary.main',
            color: 'white',
            mb: 2,
            '&:hover': {
              bgcolor: 'primary.dark',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>
            <AddIcon />
          </ListItemIcon>
          <ListItemText primary="New Conversation" />
        </ListItemButton>

        {/* Search */}
        <TextField
          fullWidth
          size="small"
          placeholder="Search models..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              bgcolor: 'grey.50',
            },
          }}
        />
      </Box>

      {/* Categories */}
      <Box sx={{ px: 2, py: 1.5 }}>
        <Box sx={{ display: 'flex', gap: 0.5, overflow: 'auto', pb: 0.5 }}>
          <Chip
            label="All"
            size="small"
            variant={activeCategory === null ? 'filled' : 'outlined'}
            color="primary"
            onClick={() => setActiveCategory(null)}
            sx={{ minWidth: 'auto' }}
          />
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.label}
              size="small"
              icon={cat.icon}
              variant={activeCategory === cat.id ? 'filled' : 'outlined'}
              color="primary"
              onClick={() => setActiveCategory(cat.id)}
            />
          ))}
        </Box>
      </Box>

      <Divider />

      {/* Model List */}
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        <List dense disablePadding>
          {activeModels.map((model) => (
            <ListItem key={model.id} disablePadding>
              <ListItemButton
                selected={selectedModel?.id === model.id}
                onClick={() => handleModelSelect(model)}
                sx={{
                  mx: 1,
                  my: 0.5,
                  borderRadius: 2,
                  transition: 'all 0.2s ease',
                  '&.Mui-selected': {
                    bgcolor: 'primary.50',
                    borderLeft: '3px solid',
                    borderColor: 'primary.main',
                    '&:hover': {
                      bgcolor: 'primary.100',
                    },
                    '& .MuiListItemIcon-root': {
                      color: 'primary.main',
                    },
                  },
                  '&:hover': {
                    bgcolor: 'grey.50',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <SmartToyIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {model.name}
                      </Typography>
                      {model.isNew && (
                        <Chip
                          label="NEW"
                          size="small"
                          color="secondary"
                          sx={{ height: 18, fontSize: '0.65rem' }}
                        />
                      )}
                    </Box>
                  }
                  secondary={model.lab}
                  secondaryTypographyProps={{ variant: 'caption' }}
                />
              </ListItemButton>
            </ListItem>
          ))}

          {activeModels.length === 0 && (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                No models found
              </Typography>
            </Box>
          )}
        </List>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
          {models.length} models available
        </Typography>
      </Box>
    </Box>
  );
}