'use client';

import { useState } from 'react';
import { Box, Drawer, useMediaQuery, useTheme } from '@mui/material';
import { AIModel } from '@/types';
import { useChat } from '@/contexts';
import SidebarModelsList from './SidebarModelsList';
import ChatArea from './ChatArea';
import DashboardNavbar from './DashboardNavbar';

interface ChatLayoutProps {
  models: AIModel[];
}

export default function ChatLayout({ models }: ChatLayoutProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const { selectedModel } = useChat();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <DashboardNavbar onMenuClick={toggleSidebar} />

      <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Sidebar - Model List */}
        {isMobile ? (
          <Drawer
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            sx={{
              '& .MuiDrawer-paper': {
                width: 300,
                boxSizing: 'border-box',
              },
            }}
          >
            <SidebarModelsList
              models={models}
              selectedModel={selectedModel}
              onSelectModel={() => setSidebarOpen(false)}
            />
          </Drawer>
        ) : (
          <Box
            sx={{
              width: 300,
              borderRight: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
              display: sidebarOpen ? 'block' : 'none',
            }}
          >
            <SidebarModelsList
              models={models}
              selectedModel={selectedModel}
            />
          </Box>
        )}

        {/* Main Chat Area */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            bgcolor: 'background.default',
          }}
        >
          <ChatArea />
        </Box>
      </Box>
    </Box>
  );
}