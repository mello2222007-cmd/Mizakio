import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins:[react()],
  build:{
    outDir:'dist',
    rollupOptions:{
      output:{
        manualChunks(id){
          if(id.includes('node_modules/three')||id.includes('@react-three')) return 'three-scene';
          if(id.includes('node_modules/react')) return 'react-core';
          if(id.includes('@supabase')) return 'supabase';
          if(id.includes('lucide-react')) return 'icons';
        }
      }
    }
  }
});
