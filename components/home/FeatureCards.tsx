'use client';

import { Box, Container, Grid, Card, CardContent, Typography, Button } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import BuildIcon from '@mui/icons-material/Build';

export default function FeatureCards() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Guided Discovery Chat */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                background: (theme) =>
                  theme.palette.mode === 'light'
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : 'linear-gradient(135deg, #312e81 0%, #4c1d95 100%)',
                color: 'white',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 2,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <SmartToyIcon sx={{ fontSize: 32 }} />
                </Box>

                <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
                  Guided Discovery Chat
                </Typography>

                <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                  Not sure which model to choose? Our AI-powered chatbot will ask
                  you questions about your needs and recommend the perfect model
                  for your use case.
                </Typography>

                <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
                  Features:
                </Typography>

                <Box component="ul" sx={{ pl: 2, mb: 3 }}>
                  <Typography component="li" variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                    Interactive questionnaire
                  </Typography>
                  <Typography component="li" variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                    Personalized recommendations
                  </Typography>
                  <Typography component="li" variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                    Side-by-side comparisons
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                  }}
                >
                  Start Discovery
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Agent Builder */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                background: (theme) =>
                  theme.palette.mode === 'light'
                    ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                    : 'linear-gradient(135deg, #4c1d95 0%, #7c2d12 100%)',
                color: 'white',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 2,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <BuildIcon sx={{ fontSize: 32 }} />
                </Box>

                <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
                  Agent Builder
                </Typography>

                <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                  Create custom AI agents by combining multiple models. Design
                  workflows, configure prompts, and build powerful AI solutions
                  without coding.
                </Typography>

                <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
                  Features:
                </Typography>

                <Box component="ul" sx={{ pl: 2, mb: 3 }}>
                  <Typography component="li" variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                    Visual workflow builder
                  </Typography>
                  <Typography component="li" variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                    Multi-model orchestration
                  </Typography>
                  <Typography component="li" variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                    Custom prompt templates
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: 'white',
                    color: 'secondary.main',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                  }}
                >
                  Build Agent
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}