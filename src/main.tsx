import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initStorageManager } from './utils/storageManager';

// Initialize storage manager on app startup
initStorageManager();

const root = document.getElementById('root')!;

// Use StrictMode only in development for better performance in production
if (import.meta.env.DEV) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  createRoot(root).render(<App />);
}
