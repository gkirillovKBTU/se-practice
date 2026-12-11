import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { copyFile } from 'node:fs/promises';

export default defineConfig({
  base: './',
  plugins: [
    svelte(),
    {
      name: 'deployment-config',
      async closeBundle() {
        await copyFile('contact-config.js', 'dist/contact-config.js');
        await copyFile('dist/svelte.html', 'dist/index.html');
      }
    }
  ],
  build: { rollupOptions: { input: 'svelte.html' } }
});
