import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire('/tmp/pdfkit-cv/package.json');
const PDFDocument = require('pdfkit');

const FONTS = '/mnt/c/Windows/Fonts';
const OUT = '/home/jairoprodev/proyectos/jairosaul.com/empleo-mkt/CV_Shantall_Zarai_Ascue_Valdez_CPS.pdf';
const INK = '#1a2744';
const MUTED = '#4a5568';
const RULE = '#d5dbe3';
const ACCENT = '#9b1c2c';
const LEFT = 48;
const WIDTH = 499;
const BOTTOM = 790;

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 38, bottom: 36, left: 48, right: 48 },
  bufferPages: true,
  info: {
    Title: 'CV — Shantall Zarai Ascue Valdez',
    Author: 'Shantall Zarai Ascue Valdez',
    Subject: 'Asistente de Marketing · Clínica Peruano Suiza',
  },
});
doc.registerFont('Reg', path.join(FONTS, 'calibri.ttf'));
doc.registerFont('Bold', path.join(FONTS, 'calibrib.ttf'));
doc.registerFont('Italic', path.join(FONTS, 'calibrii.ttf'));
const stream = fs.createWriteStream(OUT);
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
  ensure(28);
  y += 6;
  doc.font('Bold').fontSize(8.8).fillColor(ACCENT).text(title.toUpperCase(), LEFT, y, { characterSpacing: 0.9 });
  rule(y + 11);
  y += 16;
}
function roleHead(title, meta) {
  ensure(20);
  doc.font('Bold').fontSize(10.3).fillColor(INK).text(title, LEFT, y, { width: 330 });
  doc.font('Reg').fontSize(8.6).fillColor(MUTED).text(meta, LEFT, y, { width: WIDTH, align: 'right' });
  y += 13;
}
function org(text) {
  doc.font('Italic').fontSize(9).fillColor(MUTED).text(text, LEFT, y);
  y += 12;
}
function bullets(items) {
  for (const item of items) {
    const h = doc.font('Reg').fontSize(9.35).heightOfString(item, { width: WIDTH - 14 });
    ensure(h + 4);
    doc.fillColor(INK).circle(LEFT + 3, y + 5, 1.05).fill();
    doc.fillColor(INK).text(item, LEFT + 14, y, { width: WIDTH - 14 });
    y += h + 3;
  }
}

doc.font('Bold').fontSize(17).fillColor(INK).text('Shantall Zarai Ascue Valdez', LEFT, y);
y += 20;
doc.font('Bold').fontSize(10.2).fillColor(ACCENT).text(
  'Comunicadora  ·  Estrategia de marca, contenido e imagen institucional',
  LEFT,
  y,
);
y += 14;
doc.font('Reg').fontSize(9).fillColor(MUTED).text(
  'Cusco, Perú  ·  +51 990 551 461  ·  shan.asdez@gmail.com  ·  linkedin.com/in/shantallzarai',
  LEFT,
  y,
);
y += 16;
doc.save().strokeColor(INK).lineWidth(1.4).moveTo(LEFT, y).lineTo(LEFT + WIDTH, y).stroke().restore();
y += 12;

section('Perfil');
doc.font('Reg').fontSize(9.5).fillColor(INK).text(
  'Bachiller en Ciencias de la Comunicación (UNSAAC). Cofundadora y CMO de ADIS: defino estrategia de marca, calendario de contenido y vocería, y produzco piezas gráficas y audiovisuales de punta a punta (Photoshop, Illustrator, Premiere, CapCut, Canva). Comunicación institucional en la Biblioteca Municipal del Cusco y vocería en Exitosa Noticias (TV y radio). Cursos de marketing digital, community manager, TikTok, copy y storytelling. Inglés B1 (programa acelerado completo, 7 meses) y quechua. Lista para gestionar redes, campañas y cobertura — y para sostener la imagen de una clínica frente al paciente local y al visitante.',
  LEFT,
  y,
  { width: WIDTH, align: 'justify' },
);
y += 64;

section('Experiencia');
roleHead('Cofundadora y CMO — ADIS (Publicadis · Buscadis)', 'Cusco  ·  2023 – presente');
bullets([
  'Defino posicionamiento, tono de marca y estrategia de contenido del ecosistema y de los negocios que atendemos.',
  'Planifico y ejecuto campañas: piezas gráficas y audiovisuales, redes, material promocional y reporte básico de resultados.',
  'Gestiono y actualizo redes sociales y plataformas digitales propias y de clientes.',
  'Cobertura de actividades y relación con clientes: del diagnóstico a la publicación.',
  'Eco Terra Lodge: contenido y presencia digital para lodge de turismo en la región.',
  'Corporación Quival (Cusco): marca y catálogo de ferretería y materiales (~510 productos).',
  'Agril Sur: sitio, catálogo y comunicación comercial.',
  'Villa Chaco Productos (Quillabamba): landing y contenido de marca para chocolate, café y miel de origen.',
  'Cristalimag: presencia digital para taller de vidrios y aluminio.',
]);
y += 4;
roleHead('Comunicaciones y relaciones públicas', 'sep 2023 – feb 2024');
org('Biblioteca Municipal del Cusco “Gustavo Pérez Ocampo”');
bullets([
  'Fotografía oficial, diseño gráfico y visibilidad en redes de una institución pública.',
  'Protocolo y organización de eventos institucionales: autorizaciones, tono y públicos, el mismo tipo de rigor que pide una clínica.',
]);
y += 4;
roleHead('Reportera y locutora — Exitosa Noticias (TV y radio)', 'Cusco  ·  2023');
org('Prácticas preprofesionales');
bullets([
  'Investigación, redacción y presentación de reportajes. Vocería en vivo: cámara, plazos, precisión.',
  'Cobertura institucional y cara de marca: no solo edición de piezas, también hablar frente a cámara.',
]);
y += 4;
roleHead('Responsable de estrategias de contenido — Valley Camp Peru', '2023 – 2024');
bullets([
  'Contenido para ONG con audiencia internacional: storytelling, fotografía, video y comunidad.',
]);

section('Formación');
doc.font('Bold').fontSize(10.2).fillColor(INK).text('Bachiller en Ciencias de la Comunicación', LEFT, y);
y += 13;
doc.font('Reg').fontSize(9.3).fillColor(MUTED).text(
  'Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)  ·  2019 – 2024',
  LEFT,
  y,
);
y += 13;
doc.font('Reg').fontSize(9.4).fillColor(INK).text(
  'Certificado de idiomas quechua — Instituto de Idiomas de la UNSAAC.   Curso de operador de computadoras.',
  LEFT,
  y,
  { width: WIDTH },
);
y += 16;

section('Certificaciones');
doc.font('Bold').fontSize(9.4).fillColor(INK).text('Platzi', LEFT, y);
y += 12;
doc.font('Reg').fontSize(9.3).fillColor(INK).text(
  'Marketing digital · Marketing para startups · Community manager · Copywriting para one page web · Storytelling para negocios · Creación de contenido en TikTok · Creación de contenido para marca personal · Optimización de estrategias de marca en TikTok.',
  LEFT,
  y,
  { width: WIDTH },
);
y += 28;
bullets([
  'Storytelling AI for Change — Embajada de los Estados Unidos de América & ICPNA Cusco.',
  'Hackatón FemLab — UTEC Ventures.',
  'Diploma del Ministerio de Trabajo y Promoción del Empleo otorgado al emprendimiento en la región Cusco.',
]);

section('Participación');
doc.font('Reg').fontSize(9.4).fillColor(INK).text(
  'Jóvenes que transforman — Cámara de Comercio de Cusco.   Mujeres que inspiran — Universidad Continental.   Google AI junto con la UPC.',
  LEFT,
  y,
  { width: WIDTH },
);
y += 20;

section('Idiomas y herramientas');
doc.font('Reg').fontSize(9.4).fillColor(INK).text(
  'Español (nativo)  ·  Quechua (certificado UNSAAC)  ·  Inglés B1 — programa acelerado completo, 7 meses',
  LEFT,
  y,
);
y += 13;
doc.font('Reg').fontSize(9.4).fillColor(INK).text(
  'Photoshop · Illustrator · Premiere Pro · CapCut · Canva · fotografía · gestión de redes · copy · calendario editorial · reporte de campañas',
  LEFT,
  y,
  { width: WIDTH },
);

doc.end();
await new Promise((res, rej) => {
  stream.on('finish', res);
  stream.on('error', rej);
});
console.log('Wrote', OUT, fs.statSync(OUT).size, 'bytes');
try {
  fs.copyFileSync(OUT, '/mnt/c/Users/jairo/Downloads/CV_Shantall_Zarai_Ascue_Valdez_CPS.pdf');
  console.log('Copied to Downloads');
} catch (e) {
  console.log('Downloads copy skipped', e.message);
}

