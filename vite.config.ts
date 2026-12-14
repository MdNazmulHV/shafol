import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build:{rollupOptions:{output:{manualChunks:(id)=>id.includes('lucide')?'icons':id.includes('node_modules')&&!id.includes('lenis')&&!id.includes('@supabase')?'vendor':undefined}}},
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
