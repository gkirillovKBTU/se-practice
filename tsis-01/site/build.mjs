import { cp, mkdir, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await Promise.all(['index.html', 'src', 'contact-config.js'].map(path => cp(path, 'dist/' + path, {
  recursive: true,
  filter: source => !source.endsWith('.svelte') && !source.endsWith('svelte.js')
})));
