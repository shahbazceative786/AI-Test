'use client';

import { Box } from '@mui/material';
import { models } from '@/data';
import { ChatProvider } from '@/contexts';
import { ChatLayout } from '@/components/chat';

export default function DashboardPage() {
  return (
    <ChatProvider>
      <Box sx={{ height: '100vh', overflow: 'hidden', mt: -8 }}>
        <ChatLayout models={models} />
      </Box>
    </ChatProvider>
  );
}