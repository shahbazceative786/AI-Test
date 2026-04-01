'use client';

import { useState, useRef, useEffect } from 'react';
import { Box, Typography, Paper, IconButton, Tooltip, Chip, Avatar } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import { useChat } from '@/contexts';
import { models } from '@/data';
import ChatInput from './ChatInput';
import { AIModel } from '@/types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestedModels?: AIModel[];
}

// Conversation flow for model recommendations
const conversationFlow = {
  greeting: {
    message: "👋 Welcome to NexusAI! I'm here to help you find the perfect AI model for your needs.\n\nI can recommend models based on your use case. Tell me:\n\n• What will you use it for? (coding, writing, analysis, chat, etc.)\n• What's your budget preference?\n• Any specific features you need?\n\nOr simply describe your use case in your own words!",
    suggestions: ['coding', 'writing', 'analysis', 'chat', 'I need help choosing'],
  },
  useCaseQuestions: {
    coding: [
      "Great choice! For coding, I'd like to know more:\n\n• Are you working on frontend, backend, or full-stack?\n• Do you need help with code generation, debugging, or reviews?\n• What programming languages do you use?",
      "Would you prefer a faster model for quick suggestions or a more powerful one for complex tasks?"
    ],
    writing: [
      "Writing is a great use case! Let me ask:\n\n• What type of content? (blogs, marketing, technical docs)\n• Do you need creative writing or more structured content?\n• Any specific tone or style requirements?"
    ],
    analysis: [
      "For analysis tasks, I have some questions:\n\n• What type of data? (text, numbers, mixed)\n• Do you need visualizations and charts?\n• Is speed or accuracy more important?"
    ],
    chat: [
      "For conversational AI:\n\n• Is this for customer support, personal assistant, or general chat?\n• Do you need multi-language support?\n• What's your expected conversation volume?"
    ],
  },
  budgetQuestion: "What's your budget preference?\n\n• Free (great for testing)\n• Budget-friendly (<$1 per million tokens)\n• Standard ($1-10 per million tokens)\n• Premium (best performance)",
  featuresQuestion: "Any specific features you need?\n\n• Long context window?\n• Vision/multimodal capabilities?\n• Fast response times?\n• Tool/function calling?",
};

// Model recommendations based on use case
const modelRecommendations: Record<string, { models: string[]; reason: string }> = {
  coding: {
    models: ['gpt-4-turbo', 'claude-3-opus', 'claude-3.5-sonnet'],
    reason: 'Best for code generation, debugging, and technical explanations',
  },
  writing: {
    models: ['claude-3-opus', 'gpt-4-turbo', 'claude-3.5-sonnet'],
    reason: 'Excellent for creative writing, content generation, and editing',
  },
  analysis: {
    models: ['gemini-ultra', 'gpt-4-turbo', 'claude-3-opus'],
    reason: 'Great for data analysis, reasoning, and complex problem-solving',
  },
  chat: {
    models: ['claude-3-haiku', 'gpt-4o', 'claude-3.5-sonnet'],
    reason: 'Fast, responsive, and cost-effective for conversational AI',
  },
};

export default function ChatArea() {
  const { selectedModel, setSelectedModel, startNewConversation } = useChat();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationStage, setConversationStage] = useState<'greeting' | 'questions' | 'recommendations'>('greeting');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial greeting when no model is selected
  useEffect(() => {
    if (!selectedModel && messages.length === 0) {
      setMessages([
        {
          id: '1',
          role: 'assistant',
          content: conversationFlow.greeting.message,
          timestamp: new Date(),
        },
      ]);
    }
  }, [selectedModel, messages.length]);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const handleModelSelect = (model: AIModel) => {
    setSelectedModel(model);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Great choice! You've selected **${model.name}**.\n\nYou can now start chatting with this model. It's great for: ${model.useCases.join(', ')}.\n\nFeel free to ask any questions or give me a task!`,
        timestamp: new Date(),
      },
    ]);
    startNewConversation();
  };

  const processUserMessage = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    let response: { content: string; suggestedModels?: AIModel[] } = { content: '' };

    // Check for use case keywords
    if (lowerMessage.includes('coding') || lowerMessage.includes('code') || lowerMessage.includes('programming')) {
      const rec = modelRecommendations.coding;
      const suggestedModels = models.filter((m) => rec.models.includes(m.id));
      response = {
        content: `${conversationFlow.useCaseQuestions.coding[0]}\n\nBased on coding needs, here are my top recommendations:`,
        suggestedModels,
      };
    } else if (lowerMessage.includes('writing') || lowerMessage.includes('content') || lowerMessage.includes('blog')) {
      const rec = modelRecommendations.writing;
      const suggestedModels = models.filter((m) => rec.models.includes(m.id));
      response = {
        content: `${conversationFlow.useCaseQuestions.writing[0]}\n\nHere are the best models for writing:`,
        suggestedModels,
      };
    } else if (lowerMessage.includes('analysis') || lowerMessage.includes('data') || lowerMessage.includes('analytics')) {
      const rec = modelRecommendations.analysis;
      const suggestedModels = models.filter((m) => rec.models.includes(m.id));
      response = {
        content: `${conversationFlow.useCaseQuestions.analysis[0]}\n\nThese models excel at analysis:`,
        suggestedModels,
      };
    } else if (lowerMessage.includes('chat') || lowerMessage.includes('conversation') || lowerMessage.includes('assistant')) {
      const rec = modelRecommendations.chat;
      const suggestedModels = models.filter((m) => rec.models.includes(m.id));
      response = {
        content: `${conversationFlow.useCaseQuestions.chat[0]}\n\nBest options for conversational AI:`,
        suggestedModels,
      };
    } else if (lowerMessage.includes('help') || lowerMessage.includes('choose') || lowerMessage.includes('suggest')) {
      response = {
        content: "I'd love to help you choose the right model! Let me ask a few questions:\n\n1. **What's your primary use case?** (coding, writing, analysis, chat)\n2. **What's your budget range?** (free, budget, standard, premium)\n3. **Any specific features needed?** (long context, vision, fast responses)\n\nFeel free to answer any or all of these!",
      };
    } else if (lowerMessage.includes('free') || lowerMessage.includes('budget')) {
      const freeModels = models.filter((m) => m.pricing.toLowerCase().includes('free'));
      response = {
        content: "Here are the **free and budget-friendly options** available:\n\nThese are great for getting started without any cost:",
        suggestedModels: freeModels,
      };
    } else if (lowerMessage.includes('best') || lowerMessage.includes('recommend')) {
      const featuredModels = models.filter((m) => m.isFeatured).slice(0, 4);
      response = {
        content: "Here are my **top recommendations** based on overall performance and value:",
        suggestedModels: featuredModels,
      };
    } else {
      // Default response with featured models
      const featuredModels = models.filter((m) => m.isFeatured).slice(0, 3);
      response = {
        content: `Thanks for sharing! Based on your needs, here are some models that might work well:\n\nWould you like more details about any of these?`,
        suggestedModels: featuredModels,
      };
    }

    return response;
  };

  const handleSend = (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = processUserMessage(content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
        suggestedModels: response.suggestedModels,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  // Render welcome screen when no model is selected
  const renderWelcomeScreen = () => (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 4,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #ff6b3d 0%, #e5552b 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
          boxShadow: '0 14px 30px rgba(255, 107, 61, 0.3)',
          animation: 'floatSlow 5s ease-in-out infinite',
        }}
      >
        <Box sx={{ fontSize: 40 }}>🤖</Box>
      </Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Welcome to NexusAI
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 500 }}>
        I'm here to help you find the perfect AI model. Tell me what you need, and I'll recommend the best options for you.
      </Typography>

      {/* Quick Action Buttons */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mb: 4 }}>
        {['Coding', 'Writing', 'Analysis', 'Chat', 'Help me choose'].map((action) => (
          <Chip
            key={action}
            label={action}
            onClick={() => handleSend(action)}
            sx={{
              px: 1,
              py: 2.5,
              fontSize: '0.9rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'primary.50',
                color: 'primary.main',
                transform: 'translateY(-2px)',
              },
            }}
          />
        ))}
      </Box>

      {/* Popular Models Preview */}
      <Box sx={{ width: '100%', maxWidth: 800 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
          Or select a popular model to get started:
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
          {models.filter((m) => m.isFeatured).slice(0, 4).map((model) => (
            <Paper
              key={model.id}
              elevation={0}
              onClick={() => handleModelSelect(model)}
              sx={{
                p: 2,
                cursor: 'pointer',
                minWidth: 160,
                border: '1px solid',
                borderColor: 'divider',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  boxShadow: '0 8px 18px rgba(255, 107, 61, 0.2)',
                },
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {model.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {model.lab}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Messages Area */}
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {messages.length === 0 && !selectedModel ? (
          renderWelcomeScreen()
        ) : (
          messages.map((message) => (
            <Box
              key={message.id}
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'flex-start',
                flexDirection: message.role === 'user' ? 'row-reverse' : 'row',
              }}
            >
              {/* Avatar */}
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: message.role === 'user' ? 'secondary.main' : 'primary.main',
                }}
              >
                {message.role === 'user' ? <PersonIcon fontSize="small" /> : <SmartToyIcon fontSize="small" />}
              </Avatar>

              {/* Message Content */}
              <Box sx={{ flex: 1, maxWidth: '70%' }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    bgcolor: message.role === 'user' ? 'primary.main' : 'background.paper',
                    color: message.role === 'user' ? 'primary.contrastText' : 'text.primary',
                    borderRadius: 3,
                    border: message.role === 'assistant' ? '1px solid' : 'none',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {message.content}
                  </Typography>

                  {/* Suggested Models */}
                  {message.suggestedModels && message.suggestedModels.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {message.suggestedModels.map((model) => (
                          <Chip
                            key={model.id}
                            label={`${model.name} - ${model.pricing}`}
                            onClick={() => handleModelSelect(model)}
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                bgcolor: '#fff1ea',
                              },
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Paper>

                {/* Copy Button */}
                {message.role === 'assistant' && (
                  <Box sx={{ display: 'flex', gap: 0.5, mt: 1 }}>
                    <Tooltip title="Copy">
                      <IconButton
                        size="small"
                        onClick={() => handleCopy(message.content)}
                        sx={{ opacity: 0.5, '&:hover': { opacity: 1 } }}
                      >
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                )}
              </Box>
            </Box>
          ))
        )}

        {/* Typing Indicator */}
        {isTyping && (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
            <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main' }}>
              <SmartToyIcon fontSize="small" />
            </Avatar>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Thinking...
              </Typography>
            </Paper>
          </Box>
        )}

        <div ref={messagesEndRef} />
      </Box>

      {/* Input Area */}
      <ChatInput onSend={handleSend} disabled={isTyping} />
    </Box>
  );
}