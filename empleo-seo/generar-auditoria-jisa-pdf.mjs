import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const HTML = '/home/jairoprodev/proyectos/jisa_adventure/06-entregables/auditoria-jisa.html';
const OUT_DIR = '/home/jairoprodev/proyectos/jisa_adventure/06-entregables';
const PUBLIC = '/home/jairoprodev/proyectos/jairosaul.com/public/jisa-adventure';
const EMPLEO = '/home/jairoprodev/proyectos/jairosaul.com/empleo-seo';
const DOWNLOADS = '/mnt/c/Users/jairo/Downloads';
const FILE = 'Auditoria-Jisa-Adventure-Jairo.pdf';

fs.mkdirSync(PUBLIC, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto(`file://${HTML}`, { waitUntil: 'networkidle' });
const pdf = await page.pdf({
  format: 'A4',
  printBackground: true,
  margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' },
});
await browser.close();

const targets = [
  path.join(OUT_DIR, FILE),
  path.join(PUBLIC, FILE),
  path.join(EMPLEO, FILE),
];
for (const t of targets) {
  fs.writeFileSync(t, pdf);
  console.log('OK', t, fs.statSync(t).size);
}
try {
  fs.writeFileSync(path.join(DOWNLOADS, FILE), pdf);
  console.log('OK', path.join(DOWNLOADS, FILE));
} catch (e) {
  console.log('skip downloads', e.message);
}
