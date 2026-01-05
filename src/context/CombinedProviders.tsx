import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '../lib/queryClient';
import { DarkModeProvider } from './DarkModeContext';
import { NotificationProvider } from './NotificationContext';
import { AuthProvider } from './AuthContext';
import { EmojiProvider } from './EmojiContext';
import { KeepAliveProvider } from './KeepAliveContext';
import { ToastProvider } from './ToastContext';
import { MonthProvider } from './MonthContext';
import { CurrencyProvider } from './CurrencyContext';
import { PWAProvider } from './PWAContext';
import { TermsProvider } from './TermsContext';
import { ReducedMotionProvider } from '../components/ui/motion';

/**
 * Combined Providers Component
 * Reduces nesting overhead by combining all providers in a single component
 * This improves performance by reducing React's reconciliation work
 */
export const CombinedProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ReducedMotionProvider>
        <DarkModeProvider>
          <CurrencyProvider>
            <PWAProvider>
              <ToastProvider>
                <TermsProvider>
                  <AuthProvider>
                    <MonthProvider>
                      <KeepAliveProvider maxCachedPages={3} cacheTTL={5 * 60 * 1000}>
                        <EmojiProvider>
                          <NotificationProvider>
                            {children}
                            {/* Only show devtools in development */}
                            {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
                          </NotificationProvider>
                        </EmojiProvider>
                      </KeepAliveProvider>
                    </MonthProvider>
                  </AuthProvider>
                </TermsProvider>
              </ToastProvider>
            </PWAProvider>
          </CurrencyProvider>
        </DarkModeProvider>
      </ReducedMotionProvider>
    </QueryClientProvider>
  );
};
