// Turns the built single-page app into a fully rendered HTML page,
// so crawlers that don't run JavaScript still see every project, article and job.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const { render } = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href);
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const html = template.replace('<!--app-->', render());
writeFileSync(resolve(dist, 'index.html'), html);
rmSync(resolve('dist-server'), { recursive: true, force: true });
console.log('Pre-rendered dist/index.html');
