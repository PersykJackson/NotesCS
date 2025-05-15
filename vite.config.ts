import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'Post build process',
      apply: 'build',
      closeBundle() {
        const path = './dist/index.html';
        let html = fs.readFileSync(path, 'utf-8');
        html = html.replace('crossorigin', '');
        html = html.replace('crossorigin', '');
        html = html.replace('type="module"', 'defer');
        fs.writeFileSync(path, html);

        console.log('\x1b[32m✓ Post build process successfully finished.\x1b[0m');
      }
    },
  ],
  base: './',
  preview: {
    port: 5173,
  },
});
