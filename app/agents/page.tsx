'use client';

import { Box, Container, Typography, Grid, Card, CardContent, Chip, Button, Tabs, Tab } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from '@/contexts/LanguageContext';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CodeIcon from '@mui/icons-material/Code';
import EditNoteIcon from '@mui/icons-material/EditNote';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CampaignIcon from '@mui/icons-material/Campaign';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AddIcon from '@mui/icons-material/Add';

interface Agent {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  uses: number;
  rating: number;
  features: string[];
}

const agents: Agent[] = [
  {
    id: '1',
    name: 'Code Assistant Pro',
    description: 'Expert coding assistant for debugging, code review, and writing clean code.',
    category: 'coding',
    icon: <CodeIcon sx={{ fontSize: 32 }} />,
    uses: 15420,
    rating: 4.8,
    features: ['Code Review', 'Debugging', 'Documentation'],
  },
  {
    id: '2',
    name: 'Content Writer',
    description: 'Generate blog posts, articles, and marketing copy with ease.',
    category: 'writing',
    icon: <EditNoteIcon sx={{ fontSize: 32 }} />,
    uses: 23150,
    rating: 4.9,
    features: ['Blog Posts', 'SEO Content', 'Marketing Copy'],
  },
  {
    id: '3',
    name: 'Data Analyst',
    description: 'Analyze data, create visualizations, and generate insights.',
    category: 'analysis',
    icon: <AnalyticsIcon sx={{ fontSize: 32 }} />,
    uses: 8930,
    rating: 4.7,
    features: ['Data Analysis', 'Charts', 'Reports'],
  },
  {
    id: '4',
    name: 'Customer Support Bot',
    description: 'Handle customer inquiries with empathy and efficiency.',
    category: 'customer',
    icon: <SupportAgentIcon sx={{ fontSize: 32 }} />,
    uses: 12680,
    rating: 4.6,
    features: ['24/7 Support', 'Multi-language', 'Ticket Handling'],
  },
  {
    id: '5',
    name: 'Marketing Assistant',
    description: 'Plan campaigns, create content calendars, and track metrics.',
    category: 'marketing',
    icon: <CampaignIcon sx={{ fontSize: 32 }} />,
    uses: 7540,
    rating: 4.5,
    features: ['Campaign Planning', 'Social Media', 'Analytics'],
  },
  {
    id: '6',
    name: 'Research Helper',
    description: 'Conduct research, summarize papers, and cite sources.',
    category: 'research',
    icon: <SmartToyIcon sx={{ fontSize: 32 }} />,
    uses: 9870,
    rating: 4.8,
    features: ['Literature Review', 'Summarization', 'Citations'],
  },
];

const categories = [
  { id: 'all', label: 'All Agents', icon: <SmartToyIcon /> },
  { id: 'coding', label: 'Coding', icon: <CodeIcon /> },
  { id: 'writing', label: 'Writing', icon: <EditNoteIcon /> },
  { id: 'analysis', label: 'Analysis', icon: <AnalyticsIcon /> },
  { id: 'customer', label: 'Support', icon: <SupportAgentIcon /> },
  { id: 'marketing', label: 'Marketing', icon: <CampaignIcon /> },
];

export default function AgentsPage() {
  const t = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredAgents = activeCategory === 'all'
    ? agents
    : agents.filter((agent) => agent.category === activeCategory);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Chip
          label="🤖 AI Agents"
          color="primary"
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <Typography
          variant="h2"
          sx={{
            fontWeight: 700,
            mb: 2,
            background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 50%, #16c79a 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {t('agents.title')}
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
          {t('agents.subtitle')}
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 2,
            px: 4,
            py: 1.5,
            background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
          }}
        >
          {t('agents.createAgent')}
        </Button>
      </Box>

      {/* Categories */}
      <Box sx={{ mb: 4 }}>
        <Tabs
          value={activeCategory}
          onChange={(_, newValue) => setActiveCategory(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 3,
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              minHeight: 48,
            },
            '& .Mui-selected': {
              background: 'linear-gradient(135deg, rgba(255, 107, 61, 0.12) 0%, rgba(22, 199, 154, 0.1) 100%)',
            },
          }}
        >
          {categories.map((category) => (
            <Tab
              key={category.id}
              value={category.id}
              icon={category.icon}
              label={category.label}
              iconPosition="start"
            />
          ))}
        </Tabs>
      </Box>

      {/* Agents Grid */}
      <Grid container spacing={3}>
        {filteredAgents.map((agent) => (
          <Grid item xs={12} sm={6} md={4} key={agent.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                {/* Icon */}
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #ffefe6 0%, #e8fff6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'primary.main',
                    mb: 2,
                  }}
                >
                  {agent.icon}
                </Box>

                {/* Name & Rating */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {agent.name}
                  </Typography>
                  <Chip
                    label={`⭐ ${agent.rating}`}
                    size="small"
                    sx={{ bgcolor: 'primary.50', color: 'primary.main' }}
                  />
                </Box>

                {/* Description */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 2,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {agent.description}
                </Typography>

                {/* Features */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                  {agent.features.map((feature) => (
                    <Chip
                      key={feature}
                      label={feature}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem' }}
                    />
                  ))}
                </Box>

                {/* Stats */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    {agent.uses.toLocaleString()} uses
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    endIcon={<PlayArrowIcon />}
                    sx={{
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
                    }}
                  >
                    {t('agents.useAgent')}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}