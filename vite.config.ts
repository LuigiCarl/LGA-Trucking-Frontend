import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icon.svg', 'icon.png'],
      manifest: {
        name: 'LGA Trucking Management System',
        short_name: 'LGA Trucking',
        description: 'Manage trucking operations, expenses, and payroll',
        theme_color: '#6366F1',
        background_color: '#0A0A0A',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'pwa-192x192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: 'pwa-192x192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
          {
            src: 'pwa-512x512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        // Limit cache size to prevent bloat
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024, // 3MB max per file
        runtimeCaching: [
          {
            // API calls - Network First with short cache
            urlPattern: /^https:\/\/.*\/api\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              networkTimeoutSeconds: 8,
              expiration: {
                maxEntries: 30, // Reduced from 50
                maxAgeSeconds: 30 * 60, // 30 minutes (reduced from 1 hour)
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            // Images - Cache First for performance
            urlPattern: /\.(png|jpg|jpeg|svg|gif|webp)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'image-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 7 * 24 * 60 * 60, // 1 week
              },
            },
          },
          {
            // Fonts - Cache First
            urlPattern: /\.(woff|woff2|ttf|eot)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'font-cache',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
              },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    // Pre-bundle these dependencies for faster dev server startup
    include: [
      'react',
      'react-dom',
      'react-router',
      '@tanstack/react-query',
      'axios',
      'lucide-react',
      'framer-motion',
      'recharts',
    ],
    // Force optimize even if in node_modules
    force: false,
  },
  build: {
    target: 'esnext',
    outDir: 'build',
    sourcemap: false,
    minify: 'esbuild',
    chunkSizeWarningLimit: 1000,
    // Optimize build performance
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Vendor chunks for better caching
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor';
            }
            if (id.includes('react-router')) {
              return 'router';
            }
            if (id.includes('@radix-ui')) {
              return 'ui';
            }
            if (id.includes('@tanstack')) {
              return 'query';
            }
            if (id.includes('framer-motion') || id.includes('recharts')) {
              return 'charts';
            }
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    host: true,
    // Optimize dev server performance
    hmr: {
      overlay: true,
    },
    // Enable file system caching
    fs: {
      strict: false,
    },
    watch: {
      usePolling: false,
      interval: 100,
    },
  },
  preview: {
    port: 4173,
    host: true,
  },
});
