'use client';

import { Box, Container, Grid } from '@mui/material';
import { SectionTitle, NewsCard } from '@/components/ui';
import { trendingNews } from '@/data';

export default function TrendingNews() {
  return (
    <Box id="news" sx={{ py: 8, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <SectionTitle
          title="Trending AI News"
          subtitle="Stay updated with the latest developments in AI"
        />

        <Grid container spacing={3}>
          {trendingNews.map((news) => (
            <Grid item xs={12} sm={6} md={4} lg={2.4} key={news.id}>
              <NewsCard news={news} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}