import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

await rm('dist', { force: true, recursive: true });
await mkdir('dist/src', { recursive: true });

const html = await readFile('index.html', 'utf8');
await writeFile('dist/index.html', html.replaceAll('/src/', './src/'));
await cp('src', 'dist/src', { recursive: true });

console.log('Built static site in dist/');
