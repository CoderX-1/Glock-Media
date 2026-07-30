import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';

const projectRoot = process.cwd();
const outputRoot = path.join(projectRoot, '.vercel-static');

const publicDirectories = [
  'Admin-Panel',
  'Glock-Media-Blog',
  'Services',
  'assets',
  'images',
  'js',
  'videos'
];

const publicExtensions = new Set([
  '.css',
  '.html',
  '.jpeg',
  '.jpg',
  '.js',
  '.png',
  '.svg',
  '.webp'
]);

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });

for (const directory of publicDirectories) {
  await cp(
    path.join(projectRoot, directory),
    path.join(outputRoot, directory),
    { recursive: true }
  );
}

for (const entry of await readdir(projectRoot, { withFileTypes: true })) {
  if (entry.isFile() && publicExtensions.has(path.extname(entry.name).toLowerCase())) {
    await cp(
      path.join(projectRoot, entry.name),
      path.join(outputRoot, entry.name)
    );
  }
}
