'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Stepper,
  Step,
  StepLabel,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
} from '@mui/material';
import { useTranslation } from '@/contexts/LanguageContext';
import { agentTemplates, agentCategories, models } from '@/data';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BuildIcon from '@mui/icons-material/Build';
import SmartToyIcon from '@mui/icons-material/SmartToy';

interface AgentConfig {
  template: string | null;
  name: string;
  description: string;
  model: string;
  config: Record<string, Record<string, string>>;
}

const steps = ['Choose Template', 'Configure Agent', 'Select Model', 'Review & Create'];

export default function AgentBuilderPage() {
  const t = useTranslation();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [agentConfig, setAgentConfig] = useState<AgentConfig>({
    template: null,
    name: '',
    description: '',
    model: '',
    config: {},
  });

  const handleTemplateSelect = (templateId: string) => {
    const template = agentTemplates.find((t) => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      setAgentConfig((prev) => ({
        ...prev,
        template: templateId,
        name: template.name,
        description: template.description,
        model: template.compatibleModels[0] || '',
        config: {},
      }));
    }
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleFieldChange = (stepId: string, fieldId: string, value: string) => {
    setAgentConfig((prev) => ({
      ...prev,
      config: {
        ...prev.config,
        [stepId]: {
          ...prev.config[stepId],
          [fieldId]: value,
        },
      },
    }));
  };

  const selectedTemplateData = agentTemplates.find((t) => t.id === selectedTemplate);
  const featuredModels = models.filter((m) => m.isFeatured);

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Start from a template or build from scratch
            </Typography>
            <Grid container spacing={3}>
              {agentCategories.map((category) => {
                const categoryTemplates = agentTemplates.filter((t) => t.category === category.id);
                return (
                  <Grid item xs={12} key={category.id}>
                    <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                      {category.icon} {category.label}
                    </Typography>
                    <Grid container spacing={2}>
                      {categoryTemplates.map((template) => (
                        <Grid item xs={12} sm={6} md={4} key={template.id}>
                          <Card
                            sx={{
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              border: selectedTemplate === template.id ? '2px solid' : '1px solid',
                              borderColor: selectedTemplate === template.id ? 'primary.main' : 'divider',
                              '&:hover': {
                                boxShadow: 4,
                                transform: 'translateY(-2px)',
                              },
                            }}
                            onClick={() => handleTemplateSelect(template.id)}
                          >
                            <CardContent>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Typography variant="h6">{template.icon}</Typography>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                  {template.name}
                                </Typography>
                              </Box>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                {template.description}
                              </Typography>
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {template.features.map((feature) => (
                                  <Chip key={feature} label={feature} size="small" variant="outlined" />
                                ))}
                              </Box>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                );
              })}
              <Grid item xs={12}>
                <Card
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    border: selectedTemplate === 'scratch' ? '2px solid' : '1px solid',
                    borderColor: selectedTemplate === 'scratch' ? 'primary.main' : 'divider',
                    '&:hover': {
                      boxShadow: 4,
                    },
                  }}
                  onClick={() => handleTemplateSelect('scratch')}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <BuildIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          Build from Scratch
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Create a custom agent with your own configuration
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Configure your agent
            </Typography>
            {selectedTemplateData ? (
              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  {selectedTemplateData.name}
                </Typography>
                {selectedTemplateData.steps.map((step, stepIndex) => (
                  <Paper key={step.id} sx={{ p: 3, mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                      Step {stepIndex + 1}: {step.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {step.description}
                    </Typography>
                    <Grid container spacing={2}>
                      {step.fields.map((field) => (
                        <Grid item xs={12} sm={6} key={field.id}>
                          {field.type === 'text' && (
                            <TextField
                              fullWidth
                              label={field.label}
                              placeholder={field.placeholder}
                              required={field.required}
                              value={agentConfig.config[step.id]?.[field.id] || ''}
                              onChange={(e) => handleFieldChange(step.id, field.id, e.target.value)}
                            />
                          )}
                          {field.type === 'textarea' && (
                            <TextField
                              fullWidth
                              multiline
                              rows={3}
                              label={field.label}
                              placeholder={field.placeholder}
                              required={field.required}
                              value={agentConfig.config[step.id]?.[field.id] || ''}
                              onChange={(e) => handleFieldChange(step.id, field.id, e.target.value)}
                            />
                          )}
                          {field.type === 'select' && (
                            <FormControl fullWidth required={field.required}>
                              <InputLabel>{field.label}</InputLabel>
                              <Select
                                value={agentConfig.config[step.id]?.[field.id] || ''}
                                onChange={(e) => handleFieldChange(step.id, field.id, e.target.value)}
                                label={field.label}
                              >
                                {field.options?.map((option) => (
                                  <MenuItem key={option} value={option}>
                                    {option}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          )}
                          {field.type === 'multiselect' && (
                            <FormControl fullWidth required={field.required}>
                              <InputLabel>{field.label}</InputLabel>
                              <Select
                                multiple
                                value={agentConfig.config[step.id]?.[field.id]?.split(',').filter(Boolean) || []}
                                onChange={(e) => handleFieldChange(step.id, field.id, (e.target.value as string[]).join(','))}
                                label={field.label}
                              >
                                {field.options?.map((option) => (
                                  <MenuItem key={option} value={option}>
                                    {option}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          )}
                          {field.type === 'number' && (
                            <TextField
                              fullWidth
                              type="number"
                              label={field.label}
                              required={field.required}
                              value={agentConfig.config[step.id]?.[field.id] || ''}
                              onChange={(e) => handleFieldChange(step.id, field.id, e.target.value)}
                            />
                          )}
                        </Grid>
                      ))}
                    </Grid>
                  </Paper>
                ))}
              </Box>
            ) : (
              <Paper sx={{ p: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Agent Name"
                      value={agentConfig.name}
                      onChange={(e) => setAgentConfig((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      label="Agent Description"
                      value={agentConfig.description}
                      onChange={(e) => setAgentConfig((prev) => ({ ...prev, description: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={6}
                      label="System Prompt"
                      placeholder="Define your agent's behavior, personality, and instructions..."
                    />
                  </Grid>
                </Grid>
              </Paper>
            )}
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Select a model for your agent
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Choose the AI model that will power your agent. Recommended models are highlighted.
            </Typography>
            <Grid container spacing={2}>
              {featuredModels.map((model) => {
                const isSelected = agentConfig.model === model.id;
                const isRecommended = selectedTemplateData?.compatibleModels.includes(model.id);
                return (
                  <Grid item xs={12} sm={6} md={4} key={model.id}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        border: isSelected ? '2px solid' : '1px solid',
                        borderColor: isSelected ? 'primary.main' : 'divider',
                        position: 'relative',
                        '&:hover': {
                          boxShadow: 4,
                        },
                      }}
                      onClick={() => setAgentConfig((prev) => ({ ...prev, model: model.id }))}
                    >
                      {isRecommended && (
                        <Chip
                          label="Recommended"
                          color="primary"
                          size="small"
                          sx={{ position: 'absolute', top: 8, right: 8 }}
                        />
                      )}
                      <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {model.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {model.lab}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {model.description.slice(0, 100)}...
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                          {model.features.slice(0, 3).map((feature) => (
                            <Chip key={feature} label={feature} size="small" variant="outlined" />
                          ))}
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Review and create your agent
            </Typography>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Agent Name
                  </Typography>
                  <Typography variant="h6">{agentConfig.name}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Selected Model
                  </Typography>
                  <Typography variant="h6">
                    {models.find((m) => m.id === agentConfig.model)?.name || 'Not selected'}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Description
                  </Typography>
                  <Typography variant="body1">{agentConfig.description}</Typography>
                </Grid>
              </Grid>
            </Paper>

            {selectedTemplateData && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Configuration
                </Typography>
                <List>
                  {Object.entries(agentConfig.config).map(([stepId, fields]) => {
                    const step = selectedTemplateData.steps.find((s) => s.id === stepId);
                    return (
                      <ListItem key={stepId} sx={{ px: 0 }}>
                        <ListItemIcon>
                          <CheckCircleIcon color="success" />
                        </ListItemIcon>
                        <ListItemText
                          primary={step?.title}
                          secondary={Object.entries(fields)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(', ')}
                        />
                      </ListItem>
                    );
                  })}
                </List>
              </Paper>
            )}

            <Alert severity="info" sx={{ mt: 3 }}>
              Your agent will be ready to use once created. You can always modify the configuration later.
            </Alert>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Chip
          icon={<SmartToyIcon />}
          label="Agent Builder"
          color="primary"
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
          Build Your AI Agent
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Create a custom AI agent in minutes. Choose a template, configure it, and deploy.
        </Typography>
      </Box>

      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step Content */}
      {renderStepContent()}

      {/* Navigation Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          startIcon={<ArrowBackIcon />}
        >
          Back
        </Button>
        <Button
          variant="contained"
          onClick={activeStep === steps.length - 1 ? () => alert('Agent created!') : handleNext}
          endIcon={activeStep === steps.length - 1 ? undefined : <ArrowForwardIcon />}
          disabled={activeStep === 0 && !selectedTemplate}
        >
          {activeStep === steps.length - 1 ? 'Create Agent' : 'Next'}
        </Button>
      </Box>
    </Container>
  );
}