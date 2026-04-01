'use client';

import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { NewsItem } from '@/types';

interface NewsCardProps {
  news: NewsItem;
}

export default function NewsCard({ news }: NewsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error'> = {
      'Release': 'success',
      'Analysis': 'info',
      'Business': 'warning',
      'Research': 'secondary',
      'Guide': 'primary',
    };
    return colors[category] || 'primary';
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: (theme) =>
            theme.palette.mode === 'light'
              ? '0 12px 28px rgba(0,0,0,0.1)'
              : '0 12px 28px rgba(0,0,0,0.4)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Chip
            label={news.category}
            size="small"
            color={getCategoryColor(news.category)}
            variant="outlined"
          />
          <Typography variant="caption" color="text.secondary">
            {formatDate(news.date)}
          </Typography>
        </Box>

        <Typography
          variant="subtitle1"
          component="h3"
          sx={{
            fontWeight: 600,
            mb: 1,
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {news.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: 1.5,
          }}
        >
          {news.excerpt}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Source: {news.source}
        </Typography>
      </CardContent>
    </Card>
  );
}