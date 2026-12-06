import { readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';

const serverEntry = './node_modules/.tmp/ssr/entry-server.js';
const { prerender } = (await import(serverEntry)) as {
  prerender: (template: string) => string;
};
const indexHtml = new URL('dist/index.html', import.meta.url);

const template = await readFile(indexHtml, 'utf8');
const stylesheet =
  /<link rel="stylesheet"[^>]* href="(\.\/assets\/[^"]+\.css)"[^>]*>/;
const match = stylesheet.exec(template);
const href = match?.[1];
if (!match || !href) throw new Error('Expected the Vite entry stylesheet');

const css = await readFile(new URL(href, indexHtml), 'utf8');
// Built CSS URLs are relative to the CSS chunk; inline URLs resolve from index.html.
const inlineCss = css.replace(
  /url\((['"]?)([^'")]+)\1\)/g,
  (url, _quote: string, value: string) =>
    /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(value)
      ? url
      : `url("${posix.join(posix.dirname(href), value)}")`,
);
await writeFile(
  indexHtml,
  prerender(template.replace(match[0], () => `<style>${inlineCss}</style>`)),
);
