import PDFDocument from 'pdfkit';
import fs from 'node:fs';
import path from 'node:path';

const FONTS = '/mnt/c/Windows/Fonts';
const OUT_DIR = '/home/jairoprodev/proyectos/jairosaul.com/empleo-seo';
const JISA_DIR = '/home/jairoprodev/proyectos/jisa_adventure/06-entregables';
const DOWNLOADS = '/mnt/c/Users/jairo/Downloads';
const FILE = 'CV_Jairo_Saul_Salas_Quinones_Web_Master_Jisa.pdf';

const INK = '#1a1d23';
const MUTED = '#4b5563';
const RULE = '#d6d3cd';
const ACCENT = '#0d4f4a';
const LEFT = 48;
const WIDTH = 499;
const BOTTOM = 812;

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 40, bottom: 36, left: 48, right: 48 },
  bufferPages: true,
  info: {
    Title: 'CV — Jairo Saul Salas Quiñones · Web Master',
    Author: 'Jairo Saul Salas Quiñones',
    Subject: 'Web Master / Desarrollo web · Jisa Adventure',
  },
});

doc.registerFont('Reg', path.join(FONTS, 'calibri.ttf'));
doc.registerFont('Bold', path.join(FONTS, 'calibrib.ttf'));
doc.registerFont('SerifBold', path.join(FONTS, 'georgiab.ttf'));

const outPath = path.join(OUT_DIR, FILE);
const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

let y = 40;

function rule(at) {
  doc.save().strokeColor(RULE).lineWidth(0.55).moveTo(LEFT, at).lineTo(LEFT + WIDTH, at).stroke().restore();
}

function ensure(h) {
  if (y + h > BOTTOM) {
    doc.addPage();
    y = 40;
  }
}

function section(title) {
  ensure(36);
  doc.font('Bold').fontSize(9).fillColor(ACCENT).text(title.toUpperCase(), LEFT, y, {
    characterSpacing: 0.7,
  });
  rule(y + 13);
  y += 17;
}

function roleHead(title, meta) {
  ensure(22);
  doc.font('Bold').fontSize(10.1).fillColor(INK).text(title, LEFT, y, { width: 340 });
  doc.font('Reg').fontSize(8.8).fillColor(MUTED).text(meta, LEFT, y, {
    width: WIDTH,
    align: 'right',
  });
  y += 13;
}

function bullets(items) {
  for (const item of items) {
    doc.font('Reg').fontSize(9.2).fillColor(INK);
    const h = doc.heightOfString(item, { width: WIDTH - 20, lineGap: 1.1 });
    ensure(h + 6);
    doc.circle(LEFT + 5.5, y + 5, 1.1).fill(ACCENT);
    doc.font('Reg').fontSize(9.2).fillColor(INK).text(item, LEFT + 16, y, {
      width: WIDTH - 16,
      lineGap: 1.1,
      align: 'justify',
    });
    y += h + 2.4;
  }
}

function para(text, size = 9.25) {
  doc.font('Reg').fontSize(size).fillColor(INK);
  const h = doc.heightOfString(text, { width: WIDTH, lineGap: 1.3 });
  ensure(h + 6);
  doc.text(text, LEFT, y, { width: WIDTH, align: 'justify', lineGap: 1.3 });
  y += h + 4;
}

function skillLine(label, body) {
  const prefix = `${label}.  `;
  ensure(28);
  doc.font('Bold').fontSize(9).fillColor(INK).text(prefix, LEFT, y, {
    continued: true,
    width: WIDTH,
  });
  doc.font('Reg').fontSize(9).fillColor(INK).text(body, { width: WIDTH, lineGap: 1.0 });
  y = doc.y + 2.5;
}

// Header
doc.font('SerifBold').fontSize(19).fillColor(INK).text('Jairo Saul Salas Quiñones', LEFT, y, {
  width: WIDTH,
  align: 'center',
});
y += 23;
doc.font('Bold').fontSize(10.2).fillColor(ACCENT).text(
  'Desarrollador web  ·  Web Master / SEO técnico',
  LEFT,
  y,
  { width: WIDTH, align: 'center' },
);
y += 14;
doc.font('Reg').fontSize(9).fillColor(MUTED).text(
  'Cusco, Perú   ·   +51 953 865 163   ·   JairoProDev@gmail.com',
  LEFT,
  y,
  { width: WIDTH, align: 'center' },
);
y += 11;
doc.font('Reg').fontSize(9).fillColor(MUTED).text(
  'jairosaul.com/jisa-adventure   ·   github.com/JairoProDev   ·   linkedin.com/in/jairosaulprodev',
  LEFT,
  y,
  { width: WIDTH, align: 'center' },
);
y += 16;

section('Perfil');
para(
  'Desarrollador web en Cusco especializado en sitios de turismo: Next.js, performance, SEO técnico, hosting y conversión (WhatsApp / reservas). Diagnostico e implemento — no solo reporto. Experiencia como webmaster en operador de tours, modernización web con Next.js y operación de Search Console / GA4 / GTM. Busco ownership del sitio en un equipo local con tráfico real de redes.',
);

section('Muestra de trabajo relevante');
roleHead('Auditoría técnica — Jisa Adventure (jisaadventure.com)', 'Sep. 2026');
bullets([
  'Revisión en vivo del stack Next.js + Laravel: sitio solo en español (/en → 404), HTML 534–713 KB sin CDN (Hostinger US), typos sistémicos del CMS y Product schema sin aggregateRating pese al claim 4.8★.',
  'Entrega: hallazgos priorizados, plan 30/60/90 alineado al rol Web Master (performance, landings de campaña, EN, hosting/backups). jairosaul.com/jisa-adventure',
]);
y += 2;

roleHead('SEO técnico + Next.js — operador de tours Cusco', 'Ago.–Sep. 2026');
bullets([
  'Operación SEO técnico (GSC, inventarios, schema, migraciones) y greenfield en Next.js / TypeScript para catálogo de tours: performance, JSON-LD, conversión WhatsApp, medición GA4/GTM.',
]);
y += 2;

roleHead('Auditoría SEO multidominio EN/ES/PT/IT (turismo)', 'Ago. 2026');
bullets([
  'Cuatro WordPress: hreflang ausente, Offer sin priceCurrency, reseñas sin estrellas en SERP. Prototipo PHP + mapa CSV + auditor Python. jairosaul.com/peru-grand-travel',
]);
y += 3;

section('Experiencia');
roleHead('Webmaster / frontend — Sap Adventures (turismo, Cusco)', 'Ene.–Dic. 2021');
bullets([
  'WordPress, frontend, publicación de tours y contenido, operación del canal digital. Temas, fichas, WhatsApp como cierre — stack típico de agencia cusqueña.',
]);
y += 2;

roleHead('Desarrollo web y productos digitales — Cusco / LatAm', '2022 – presente');
bullets([
  'Sitios y landings en Next.js / TypeScript (deploy Vercel), SEO on-page, catálogos y medición en Search Console. Clientes y proyectos en Cusco, Arequipa y LatAm.',
  'Roles de ownership técnico (CTO) en Cachimboz y La Tatuadora: arquitectura, entregas y producto en producción.',
]);
y += 2;

roleHead('Full-stack — Midas AI / Burse AI (Duke University)', 'Dic. 2024 – Feb. 2025');
bullets([
  'MVP de reembolsos: frontend/backend, APIs de pago, flujos de aprobación.',
]);
y += 3;

section('Competencias para el rol');
skillLine(
  'Web Master',
  'Next.js, React, TypeScript, HTML/CSS/Tailwind, Git, nginx, VPS/Hostinger, DNS, Cloudflare/CDN, backups, landings de campaña, coordinación con marketing y diseño.',
);
skillLine(
  'SEO técnico',
  'Core Web Vitals, schema JSON-LD, hreflang, sitemaps/robots, GSC, GA4, GTM, UTMs, indexación y canonical.',
);
skillLine(
  'Turismo',
  'Fichas de tour, CTAs WhatsApp, conversión híbrida (reservar / chat), operadores Cusco (experiencia directa en agencia).',
);
y += 2;

section('Idiomas y formación');
para(
  'Español nativo. Inglés B2 (lectura técnica y documentación). Formación autodirigida en producción; referencia habitual: Google Search Central. Platzi, EDteam, freeCodeCamp. 1.er lugar hackathon Paqarina Wasi (UNSAAC).',
  9.1,
);

doc.end();

await new Promise((resolve, reject) => {
  stream.on('finish', resolve);
  stream.on('error', reject);
});

fs.mkdirSync(JISA_DIR, { recursive: true });
fs.copyFileSync(outPath, path.join(JISA_DIR, FILE));
try {
  fs.copyFileSync(outPath, path.join(DOWNLOADS, FILE));
  console.log('OK downloads', path.join(DOWNLOADS, FILE));
} catch (e) {
  console.log('skip downloads', e.message);
}
console.log('OK', outPath);
console.log('OK', path.join(JISA_DIR, FILE));
console.log('bytes', fs.statSync(outPath).size);
console.log('pages', doc.bufferedPageRange().count);
