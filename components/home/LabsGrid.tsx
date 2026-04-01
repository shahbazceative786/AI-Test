'use client';

import { Box, Container, Grid } from '@mui/material';
import { SectionTitle, LabCard } from '@/components/ui';
import { labs } from '@/data';

export default function LabsGrid() {
  return (
    <Box id="labs" sx={{ py: 8, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <SectionTitle
          title="AI Labs"
          subtitle="Leading research organizations building the future of AI"
        />

        <Grid container spacing={3}>
          {labs.map((lab) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={lab.id}>
              <LabCard lab={lab} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}