'use client';

import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from '@/theme/theme';
import { Header, Footer } from '@/components/layout';
import { LanguageProvider } from '@/contexts/LanguageContext';
import NextNProgress from 'nextjs-toploader';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ff6b3d" />
        <meta
          name="description"
          content="NexusAI - Your comprehensive directory for AI models. Compare pricing, features, and find the perfect model for your use case."
        />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
        <title>NexusAI - AI Model Directory</title>
      </head>
      <body style={{ margin: 0 }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <LanguageProvider>
            <NextNProgress
              color="#ff6b3d"
              height={3}
              showSpinner={false}
            />
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                bgcolor: 'background.default',
              }}
            >
              <Header />
              <Box component="main" className="slide-up-fade" sx={{ flexGrow: 1 }}>
                {children}
              </Box>
              <Footer />
            </Box>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}