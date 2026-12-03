import { readFile, writeFile } from 'node:fs/promises';

const serverEntry = './node_modules/.tmp/ssr/entry-server.js';
const { prerender } = (await import(serverEntry)) as {
  prerender: (template: string) => string;
};
const indexHtml = new URL('dist/index.html', import.meta.url);

await writeFile(indexHtml, prerender(await readFile(indexHtml, 'utf8')));
