import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Configuração de proxy para desenvolvimento
  server: {
    port: 5173,
    proxy: {
      // Proxy para o backend
      '/bff': {
        target: 'http://bff:4000', // URL do seu backend
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/bff/, ''),
      },
    },
  },
  
  // Configuração de build
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Separar vendors grandes em chunks
          'mui-core': ['@mui/material', '@mui/icons-material'],
          'mui-datagrid': ['@mui/x-data-grid'],
          'redux': ['@reduxjs/toolkit', 'react-redux'],
          'charts': ['recharts'],
        },
      },
    },
  },
});
