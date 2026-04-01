'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AIModel, Message, Conversation } from '@/types';

interface ChatState {
  selectedModel: AIModel | null;
  messages: Message[];
  inputText: string;
  isStreaming: boolean;
  conversations: Conversation[];
  currentConversationId: string | null;
}

interface ChatContextType extends ChatState {
  setSelectedModel: (model: AIModel | null) => void;
  setInputText: (text: string) => void;
  sendMessage: (content: string) => void;
  clearMessages: () => void;
  startNewConversation: () => void;
  loadConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ChatState>({
    selectedModel: null,
    messages: [],
    inputText: '',
    isStreaming: false,
    conversations: [],
    currentConversationId: null,
  });

  const setSelectedModel = useCallback((model: AIModel | null) => {
    setState((prev) => ({ ...prev, selectedModel: model }));
  }, []);

  const setInputText = useCallback((text: string) => {
    setState((prev) => ({ ...prev, inputText: text }));
  }, []);

  const sendMessage = useCallback((content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isStreaming: true,
    }));

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `This is a simulated response from ${state.selectedModel?.name || 'AI'}. In production, this would be streamed from the actual API.`,
        timestamp: new Date(),
        model: state.selectedModel?.name,
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isStreaming: false,
      }));
    }, 1500);
  }, [state.selectedModel]);

  const clearMessages = useCallback(() => {
    setState((prev) => ({ ...prev, messages: [] }));
  }, []);

  const startNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      model: state.selectedModel?.id || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setState((prev) => ({
      ...prev,
      conversations: [newConversation, ...prev.conversations],
      currentConversationId: newConversation.id,
      messages: [],
    }));
  }, [state.selectedModel]);

  const loadConversation = useCallback((id: string) => {
    const conversation = state.conversations.find((c) => c.id === id);
    if (conversation) {
      setState((prev) => ({
        ...prev,
        currentConversationId: id,
        messages: conversation.messages,
      }));
    }
  }, [state.conversations]);

  const deleteConversation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.filter((c) => c.id !== id),
      currentConversationId:
        prev.currentConversationId === id ? null : prev.currentConversationId,
    }));
  }, []);

  return (
    <ChatContext.Provider
      value={{
        ...state,
        setSelectedModel,
        setInputText,
        sendMessage,
        clearMessages,
        startNewConversation,
        loadConversation,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}