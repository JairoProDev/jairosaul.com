/**
 * Datos de la página /jisa-adventure (pitch Web Master).
 * Teléfono personal. No indexar (robots + metadata).
 */
export const AUDIT_DATE_ISO = '2026-09-14';
export const AUDIT_DATE_LABEL = '14 de septiembre de 2026';

export const PAGE_PATH = '/jisa-adventure';
export const PAGE_URL = `https://jairosaul.com${PAGE_PATH}`;

export const PAGE_TITLE = 'Auditoría técnica: Jisa Adventure (jisaadventure.com)';
export const PAGE_DESCRIPTION =
  'Revisión en vivo del Next.js de Jisa Adventure: sitio solo en español, HTML 500–700 KB sin CDN, typos del CMS y gaps de schema. Plan 30 días para el rol Web Master.';

const PHONE_DISPLAY = '+51 953 865 163';
const WHATSAPP = 'https://wa.me/51953865163';
const EMAIL = 'JairoProDev@gmail.com';
const LINKEDIN = 'https://linkedin.com/in/JairoSaulProDev';

const waText = encodeURIComponent(
  'Hola Jairo, vi la auditoría de Jisa Adventure y quiero conversar.',
);

export const contact = {
  name: 'Jairo Saul Salas Quiñones',
  shortName: 'Jairo',
  location: 'Cusco',
  email: EMAIL,
  phone: PHONE_DISPLAY,
  whatsapp: `${WHATSAPP}?text=${waText}`,
  mailto: `mailto:${EMAIL}?subject=${encodeURIComponent('Auditoría Jisa Adventure')}`,
  linkedin: LINKEDIN,
  role: 'Desarrollo web · Web Master / SEO técnico',
  previous: 'Experiencia en Next.js y SEO técnico para operadores de tours en Cusco',
};

export type Severity = 'critica' | 'alta' | 'media';

export const findings: {
  id: string;
  n: string;
  title: string;
  severity: Severity;
  severityLabel: string;
  impact: string;
  effort: string;
  body: string[];
  solution: string;
}[] = [
  {
    id: 'en-wall',
    n: '1',
    title: 'El tráfico internacional choca con un muro en español',
    severity: 'critica',
    severityLabel: 'Crítica',
    impact:
      'Cobran en USD y muestran reseñas en inglés, pero /en da 404 y no hay hreflang. El viajero de TikTok/IG no cierra.',
    effort: 'Medio',
    body: [
      'html lang="es", og:locale=es_PE. En fichas hay hreflang="es" solo autorreferencial — no hay EN/PT.',
      'curl -I https://jisaadventure.com/en → HTTP 404. Misma respuesta en rutas EN de producto.',
      'Instagram ~122K y TikTok ~114K empujan demanda global; Beacons empuja “entrada Machu Picchu”; el sitio no tiene capa EN indexable.',
    ],
    solution:
      'Fase 1: landing EN del top tour + hreflang ES↔EN en top 3 fichas + CTAs EN a WhatsApp/reservar. No traducir todo el catálogo el mes 1.',
  },
  {
    id: 'weight-cdn',
    n: '2',
    title: 'HTML de 500–700 KB sin CDN (VPS Hostinger en EE.UU.)',
    severity: 'critica',
    severityLabel: 'Crítica',
    impact:
      'El documento HTML solo ya es demasiado pesado en 4G. Marketing paga el clic; el bounce se come el margen.',
    effort: 'Medio',
    body: [
      'Pesos medidos el 14 sep 2026: home ~534 KB, ficha Machu Picchu ~713 KB, hub Cusco ~616 KB.',
      'IP 93.188.164.132 — Hostinger Phoenix. nginx + Next.js prerender. Sin Cloudflare/CDN en apex.',
      'HSTS sí. Faltan CSP, X-Content-Type-Options, Referrer-Policy, frame-ancestors.',
    ],
    solution:
      'Cloudflare delante del VPS; techo a anchos /_next/image; dieta de payload RSC/CSS en hubs; runbook de backups Next + Laravel storage.',
  },
  {
    id: 'cms-typos',
    n: '3',
    title: 'Typos sistémicos del CMS en la superficie de confianza',
    severity: 'alta',
    severityLabel: 'Alta',
    impact:
      'Venden 11 años, +10K viajeros y 4.8★. “Viajeros satisfecho” y “profecional” restan reservas en el primer scroll.',
    effort: 'Bajo',
    body: [
      'Home: “Viajeros satisfecho”, profecional, Ingles/Turistico sin tildes.',
      'Equipo: “Diseñador Gràfico”. Historia: “mas de 10.000”.',
      'Formulario de contacto: placeholder jisaAdventure@gmail.com.',
      'Patrón de includes compartidos desde sistema.jisaadventure.com (Laravel), no un typo suelto.',
    ],
    solution:
      'Barrido QA de includes + checklist de publicación con marketing/diseño + title-case en cards. Victoria visible en semana 1.',
  },
  {
    id: 'schema-reviews',
    n: '4',
    title: 'Product schema sin aggregateRating pese al 4.8★',
    severity: 'alta',
    severityLabel: 'Alta',
    impact:
      'Las estrellas en Google suben el CTR. El trabajo de reseñas ya existe; el markup no cobra ese valor.',
    effort: 'Bajo / medio',
    body: [
      'Tours emiten Product + Offer (con priceCurrency) + FAQPage — bien.',
      'grep aggregateRating en fichas: ausente.',
      'Home puede mostrar snippets negativos del widget sin curaduría.',
    ],
    solution:
      'aggregateRating por producto con reseñas reales visibles. No copiar 4.8 corporativo a todas las fichas.',
  },
  {
    id: 'ops',
    n: '5',
    title: 'Ops SEO, landings de campaña y hardening',
    severity: 'media',
    severityLabel: 'Media',
    impact:
      'Beacons hace de LP; faltan landings first-party. /contacto fuera del sitemap. Admin en el mismo host.',
    effort: 'Medio',
    body: [
      'sitemap.xml ~63 URLs; /contacto no listado.',
      'Convocatoria Web Master pide explícitamente landings para marketing — gap claro.',
      'Security headers incompletos más allá de HSTS.',
    ],
    solution:
      'Plantilla LP TikTok/IG → UTM → WA/Reservar; sitemap completo; headers en nginx; documentar backups.',
  },
];

export const stack = [
  { layer: 'Frontend', value: 'Next.js App Router (prerender / ISR)' },
  { layer: 'CMS / admin', value: 'Laravel — sistema.jisaadventure.com' },
  { layer: 'Hosting', value: 'Hostinger VPS · 93.188.164.132 · Phoenix US' },
  { layer: 'CDN', value: 'Ninguno detectado' },
  { layer: 'Analytics', value: 'GTM-KNG3P5MC' },
  { layer: 'Conversión', value: 'Carrito + /reservar + WhatsApp' },
];

export const plan30 = [
  'Corregir typos críticos en includes del CMS',
  'Cloudflare (o CDN) + techo de imágenes Next',
  'Security headers base en nginx',
  'Plantilla + 1 landing de campaña con UTM',
  'Sitemap: agregar /contacto + re-submit GSC',
  'Spec de /en para el top tour (listo para contenido)',
];
