import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'resources/scripts'),
      '@components': resolve(__dirname, 'resources/scripts/components'),
      '@elements': resolve(__dirname, 'resources/scripts/components/elements'),
      '@api': resolve(__dirname, 'resources/scripts/api'),
      '@plugins': resolve(__dirname, 'resources/scripts/plugins'),
    },
  },
  build: {
    outDir: 'public/assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        'app': resolve(__dirname, 'resources/scripts/app.tsx'),
        'theme': resolve(__dirname, 'resources/js/theme.js'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@headlessui/react', '@heroicons/react'],
          charts: ['chart.js'],
        },
      },
    },
    minify: 'terser',
    sourcemap: false,
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    cors: true,
    proxy: {
      '/api': {
        target: 'http://localhost:80',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  css: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
});
