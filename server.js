import fs from 'node:fs';
import path from 'node:path';
import { register } from 'tsx/esm/api';

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

const distIndex = path.resolve(process.cwd(), 'dist', 'index.html');
if (process.env.NODE_ENV === 'production' && !fs.existsSync(distIndex)) {
  const { build } = await import('vite');
  await build();
}

register();
await import('./server.ts');
