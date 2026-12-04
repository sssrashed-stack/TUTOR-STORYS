import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

const APP_ROOT = path.dirname(fileURLToPath(import.meta.url));

async function boot() {
  const distIndex = path.resolve(APP_ROOT, 'dist', 'index.html');
  if (process.env.NODE_ENV === 'production' && !fs.existsSync(distIndex)) {
    const { build } = await import('vite');
    await build({ root: APP_ROOT });
  }

  const compiledServer = path.resolve(APP_ROOT, 'dist', 'server.mjs');
  if (fs.existsSync(compiledServer)) {
    await import(pathToFileURL(compiledServer).href);
  } else {
    const { register } = await import('tsx/esm/api');
    register();
    await import(pathToFileURL(path.resolve(APP_ROOT, 'server.ts')).href);
  }
}

boot().catch((err) => {
  console.error('Failed to start Tutor Story server:', err);
  process.exit(1);
});
