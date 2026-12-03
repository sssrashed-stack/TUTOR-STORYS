import fs from 'node:fs';
import path from 'node:path';

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

const distIndex = path.resolve(process.cwd(), 'dist', 'index.html');
if (process.env.NODE_ENV === 'production' && !fs.existsSync(distIndex)) {
  const { build } = await import('vite');
  await build();
}

const compiledServer = path.resolve(process.cwd(), 'dist', 'server.mjs');
if (fs.existsSync(compiledServer)) {
  await import('./dist/server.mjs');
} else {
  const { register } = await import('tsx/esm/api');
  register();
  await import('./server.ts');
}
