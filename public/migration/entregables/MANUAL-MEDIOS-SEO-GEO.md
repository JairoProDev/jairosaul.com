# Manual de medios — imágenes y video (PGT)

**Para:** SEO, contenido, redes, Einel, editores del CMS.  
**Algoritmo en código (la misma barra):** `pgt-web/src/lib/media-seo-rules.ts`  
**Verificar un archivo:** `cd pgt-web && npm run media:audit -- ruta/foto.jpg`  
**Arreglar una foto mala:** `npm run media:fix -- --preset=web foto.jpg` (WebP) o `--preset=drupal` (JPEG q82, lo que acepta Media Library).  
**En el CMS:** al pegar `heroImage` aparece un recuadro 0–100 (formato, peso, nombre, ALT). Campo `heroImageAlt` al lado.

Una foto “lista” no es la más linda. Es la que **pesa poco, se llama como el tour, describe el lugar y no rompe el LCP**.

---

## 1. Algoritmo (30 segundos)

```
1. ¿Para qué canal?     → elige ROL (hero, gallery, og, redes, poster, video)
2. ¿Cumple píxeles?     → si no, recorta/reescala; no subas 4K a un thumb
3. ¿Pesa de más?        → WebP q82 (web) o JPEG q82 (Drupal)
4. ¿El filename es SEO? → slug-rol-hint.ext  |  NUNCA IMG_4032.JPG
5. ¿Hay ALT único?      → sujeto + lugar, 80–140 chars, sin “imagen de”
6. ¿GEO?                → el lugar está en ALT + (Drupal) geo.placename / IPTC
7. Score ≥ 85           → publica    60–84 → corrige     <60 → no subas
```

El CLI y el CMS usan **los mismos pesos**. No hay una regla para Jairo y otra para el equipo.

---

## 2. Checklist por rol (imprime esta tabla)

| Rol | Píxeles mín. | Peso techo | Formato web | Formato Drupal | Nombre |
|-----|--------------|------------|-------------|----------------|--------|
| **Hero** (LCP) | 1600×900 | 380 KB (ideal &lt;250) | WebP / AVIF | JPEG q82 | `{slug}-hero.webp` |
| **Galería** (máx. 5 + hero) | 1200×800 | 280 KB | WebP | JPEG | `{slug}-gallery-01.webp` |
| **Open Graph** | **1200×630** | 300 KB | JPG | JPG | `{slug}-og.jpg` |
| **Card / listado** | 640×400 | 80 KB | WebP | JPEG | `{slug}-card.webp` |
| **Logo** | 128–512 | 40 KB | SVG/WebP | PNG | `pgt-logo.webp` |
| **Feed IG** | 1080×1080 | 500 KB | JPG | — | no va al sitio |
| **Story 9:16** | 1080×1920 | 600 KB | JPG | — | no va al sitio |
| **Poster video** | 1280×720 | 220 KB | WebP/JPG | JPEG | `{slug}-poster.webp` |
| **Video tour** | 1280×720+ | **4 MB** (techo 8) | mp4 H.264 | igual | `{slug}-hero.mp4` + `.vtt` |

**Prohibido en web:** PNG de foto (pesa 3–10×), GIF, BMP, TIFF, PDF “como imagen”, texto incrustado ilegible en mobile, collage de 4 tours, logo de OTA, related-tour del sidebar de WP.

---

## 3. Nombre de archivo (Google lo lee)

**Bien:** `the-classic-salkantay-trek-5d-hero.webp`  
**Mal:** `IMG_4032.JPG`, `WhatsApp Image 2026-08-01.jpeg`, `salkantay final FINAL (2).png`

Reglas:

- kebab-case, minúsculas, sin espacios ni tildes  
- 8–80 caracteres  
- incluye el **slug** del tour/blog  
- un rol: `hero` / `gallery-02` / `poster` / `og`

---

## 4. ALT, Title, GEO (no son lo mismo)

| Campo | Dónde | Qué poner | Qué no |
|-------|--------|-----------|--------|
| **ALT** | HTML `alt`, CMS `heroImageAlt`, Drupal Media Alt, WP Attachment | “Salkantay SKY 5D trek toward Machu Picchu — Cusco, Peru \| Peru Grand Travel” | “image”, “photo 1”, igual al H1 tal cual |
| **Title** (media) | Drupal `name`/`title`, WP Title | Título corto del archivo en biblioteca | Párrafo; no dupliques el ALT |
| **GEO** | Drupal geo.placename / ICBM en tour; ALT con ciudad | “Cusco, Peru”, “Machu Picchu, Aguas Calientes” | GPS del oficina en Av. El Sol si la foto es de la montaña (el lugar de la **escena**) |
| **Caption** | Opcional, visible | Crédito fotógrafo si aplica | Keyword stuffing |

Fórmula ALT:

`{qué se ve} — {lugar} | Peru Grand Travel`  
80–140 caracteres. Una marca al final, no cinco.

Galería: **cada foto un ALT distinto** (amanecer, campamento, tren, citadel). Cinco veces el mismo H1 = ruido.

---

## 5. Video en cada ficha de tour

Plan: un video **corto** por tour, no un documental.

| Pieza | Obligatorio | Spec |
|-------|-------------|------|
| `mp4` H.264 + AAC | Sí | 1280×720 o 1920×1080, ≤45 s (loop hero ≤15 s) |
| Poster | **Sí** | Es el LCP si el mp4 no carga |
| Captions `.vtt` | Sí EN; ES/PT si el mercado existe | Accesibilidad + GEO de habla |
| Autoplay | Solo **muted** | Con sonido = fail |
| Schema | `VideoObject` (name, thumbnail, uploadDate, duration) | En next. va en código; en WP/Drupal hay que pegarlo |

**Dónde hospedarlo (de mejor a peor para LCP):**

1. **Archivo propio** en CDN (mismo dominio o Cloudflare) + `<video poster>` — control total, mejor CWV.  
2. **Cloudflare Stream / Mux** — player ligero, captions, no YouTube related.  
3. **YouTube nocookie** — fácil para redes; **malo** para LCP (iframe pesado, related de competencia). Usar solo debajo del fold, nunca como hero.  
4. Vimeo — similar a YT, un poco más limpio, igual iframe.

**WP hoy:** casi siempre embed de YouTube (Tourmaster/page builder). No copies eso a Drupal ni a next.  
**Drupal:** Media tipo Remote video **o** file; el file + poster gana. Flood 300 s: no subas 18 mp4 a mano en una tarde (batch o Stream).  
**CMS PGT:** campos previstos (cuando se activen): `heroVideo` (URL mp4), `heroVideoPoster`, `heroVideoCaptions`. Hasta entonces: poster = `heroImage`, el video no se pega en el HTML a lo WP.

Redes: el Reel 9:16 **no** es el archivo del tour. Export aparte. No reutilices el 16:9 del sitio en Stories sin recorte.

---

## 6. Cómo funciona en cada plataforma

### WordPress (www)

- Fotos viven en `/wp-content/uploads/AAAA/MM/nombre-original.jpg`.  
- Rank Math / attachment: Title, ALT, Caption. **Casi nunca están llenos** (de ahí `alt=""` en auditorías).  
- Tourmaster mete related tours y banners en la “galería”. Hay que filtrarlos (el script `optimize-tour-images.mjs` ya lo hace).  
- No hay WebP automático fiable; el page builder sirve originales de 2–4 MB.  
- Blog = **otro WP** (`/blog/wp-admin/`). Misma disciplina de ALT.

### Drupal (staging → futuro www)

- Media Library: Name + Alt + Title **por archivo**. Llenar los 3.  
- WebP a menudo **bloqueado** → JPEG ≤1600 px q82 (`--preset=drupal`).  
- Flood control 300 s: batch de 6 fotos, no 40.  
- Campos tour (lote Jairo): featured `field_anymerce_media`, slider `field_prod_slid_med`. Manifest: `media-ready.json` por slug.  
- GEO del **tour** (placename/ICBM) no sustituye el ALT de cada foto.

### CMS propio (Payload en next.)

- Hoy **no hay Blob de pago**: se pega URL `/images/content/tour/{slug}/hero.webp` (archivo en el repo) o URL pública.  
- `next/image` genera AVIF/WebP al vuelo (qualities 70/75). Aun así el **archivo fuente** debe estar en el peso de la tabla: Next no salva un PNG de 8 MB en LCP.  
- Verificador en el campo hero: score 0–100 + ALT sugerido.  
- `heroImageAlt` se renderiza en tour/blog.  
- Flujo feliz: `media:fix` → guardar en `public/images/content/...` → pegar path en CMS → ALT → publish.

---

## 7. De dónde sacar fotos (caminos, del más limpio al más sucio)

1. **Banco propio PGT** (guías, viajes 2025–26) — mejor GEO, sin stock genérico. Carpeta Drive por slug.  
2. **Fotógrafo con cesión** — contrato + crédito en caption.  
3. **Cliente con permiso escrito** — útil para redes; revisa caras de menores.  
4. **Export WP ya filtrado** (`wp-export-tours-jairo/{slug}/assets/ready`) — para Drupal.  
5. **Stock** (solo si no hay propia) — Unsplash/Getty de Machu Picchu **igual que 400 OTAs**. SEO no gana; UX se siente fake. Evitar en hero.

Organización Drive (propuesta única para todos):

```
PGT-MEDIA/
  tours/{slug}/originals/
  tours/{slug}/web/          ← salida media:fix web
  tours/{slug}/drupal/       ← JPEG ready
  tours/{slug}/video/        ← mp4 + vtt + poster
  blogs/{slug}/
  social/{campaña}/          ← 1080 y 9:16, NUNCA mezclar con web
```

Un slug = una carpeta. Quien sube a Drupal o al CMS copia de `web/` o `drupal/`, no de `originals/`.

---

## 8. Foto mala → automática

Sí se puede **reparar peso, formato, orientación EXIF y recorte máximo**. No se puede inventar un ALT bueno ni un filename con el slug si no se lo pasas.

```bash
cd pgt-web
# Ver score
npm run media:audit -- --role=hero --h1="Salkantay SKY 5D" --alt="..." ./IMG_4032.JPG

# Drupal (JPEG)
npm run media:fix -- --preset=drupal --out=./the-classic-salkantay-trek-5d-hero.jpg ./IMG_4032.JPG

# Sitio next. (WebP)
npm run media:fix -- --preset=web --out=./public/images/content/tour/the-classic-salkantay-trek-5d/hero.webp ./IMG_4032.JPG
```

Lote Drupal (ya existía): `pgt/03-seo/scripts/optimize-tour-images.mjs` — 6 fotos, JPEG, `media-ready.json` con name/alt/title.

Lo que **no** automatizamos (y no debemos fingir):

- Saber si la foto es del tour o de un related de WP  
- Un ALT que mienta (“amanecer” de noche)  
- Quitar personas/logos con IA sin revisión humana  
- Recomprimir video (usar HandBrake: preset “Web 720p”)

---

## 9. Verificadores (el listón, no un plugin más)

| Herramienta | Quién | Qué gana vs Rank Math / TinyPNG suelto |
|-------------|-------|----------------------------------------|
| Recuadro en CMS (hero) | Areli, Lizet, Ricardo | Score **del estándar PGT**, no un “SEO 80/100” genérico. Mira filename + LCP + ALT. |
| `npm run media:audit` | SEO / Einel | Carpeta entera, exit code 2 si &lt;60. Sirve en QA de cutover. |
| `media:fix` | cualquiera | Misma receta Drupal vs web. TinyPNG no sabe que Drupal bloquea WebP. |
| `optimize-tour-images.mjs` | lote 18 | Filtra basura WP + 6 fotos + JSON para Media Library. |

Próximo (cuando haya Blob o Stream): upload en CMS que **corra `media:fix` al guardar** y rechace score &lt;60. Hoy el recuadro ya frena al editor antes de publicar un IMG_4032.

---

## 10. UX / UI (además de Google)

- Hero: una escena, cara visible o paisaje nítido, **sin texto metido en la foto** (el H1 va en HTML).  
- No recortes cabezas en 16:9.  
- Galería: orden narrativo (llegada → trail → campamento → citadel), no aleatorio.  
- Contraste: no hero oscurísimo + H1 blanco ilegible.  
- Mobile: el sujeto a 1/3 central (safe crop).  
- Video: poster nítido; si autoplay, muted y ≤15 s o el bounce mata el LCP.

---

## 11. Scorecard para el cuarteto (misma regla)

Por URL piloto (Salkantay, Things MP, Circuit 3):

- [ ] Filename kebab con slug  
- [ ] Hero ≥1600 de ancho, &lt;380 KB (web) o JPEG Drupal  
- [ ] ALT 80–140, lugar en el texto  
- [ ] 0 `alt=""` en el HTML de la galería  
- [ ] OG 1200×630 distinto si el recorte 16:9 no sirve en WhatsApp  
- [ ] Si hay video: poster + vtt + &lt;8 MB  

Quien no pase esto, la ficha **no está migrada**. Está copiada.
