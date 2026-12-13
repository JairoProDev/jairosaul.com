# Guion de estudio · migración PGT · 4 sep 2026

Solo para ti (celular). La pantalla usa `index.html` (18 slides, sin portadas).

Links: sí van en cada slide. Además precarga pestañas (ver `CHECKLIST-SALA.md`).

---

## Glosario (1 vez)

| Término | En cristiano |
|---------|----------------|
| GSC | Search Console: impresiones, clics, posición de www |
| CTR | Clics ÷ impresiones. Posición buena + CTR bajo = snippet flojo |
| PSI | PageSpeed Insights, nota 0–100 de velocidad en lab |
| LCP | Cuánto tarda el bloque grande visible. Ideal &lt; 2,5 s |
| noindex | Le pedimos a Google que no indexe (next. lo tiene) |
| 301 | Redirect permanente URL vieja → nueva |
| Canibalización | Dos URLs pelean la misma keyword |
| Pathauto | En Drupal: genera `/tour/slug` en vez de `/product/9` |
| Schema / JSON-LD | Datos estructurados (Product, FAQ…) |

---

## Antes de entrar

Ver `CHECKLIST-SALA.md`. Resumen: presentación F11 + 3 tours Salkantay + Things MP ×3 + CMS + **3 PSI ya corridos** (no esperes en sala).

Duración completa ~18–20 min. Corta 8 min: 1, 2, 3, 5, 6, 10, 11, 13, 17, 18.

---

### Slide 1 · Contexto

**Contexto:** Si no aclaras los tres sitios, preguntan por qué next. no está en GSC o por qué la IP “es el sitio nuevo”.

**Qué decir:**  
“Trabajamos la misma marca en tres lados. www es WordPress en vivo: ahí están Google y los clientes. La IP es Drupal staging de la migración. next. es laboratorio y CMS; está en noindex, así que no trae clics de Search Console.”

**No digas:** que next. ya rankea; que Drupal ya es www.

**Links:** en el slide (WP, Drupal, next., /admin).

---

### Slide 2 · Asignaciones

**Contexto:** El Sheet del 25 ago partió ~73 tours y ~454 blogs en 4. Tú confirmaste CSV: 18 + 115. Los otros ~igual de tamaño; su lista exacta está en el Sheet, no en tu repo.

**Qué decir:**  
“El reparto: Areli bloques 1 y 3, Lizet 2 y 2, yo tours 3 y blogs 4, Ricardo 4 y 1. En números: diecinueve mil impresiones en mis tours, posición media treinta y nueve, ninguno en top 10. En blogs casi cien mil impresiones, treinta y dos clics, ochenta y tres en cero.”

**No digas:** que inventaste las URLs de los demás.

---

### Slide 3 · Tabla 18 tours

**Contexto:** Demuestras el lote completo. La fila Salkantay 5D va resaltada. Puedes ordenar por impresiones o posición mientras hablas.

**Qué decir:**  
“Estos son los dieciocho. Cada fila tiene link a WordPress, Drupal y next. El piloto es Salkantay 5D, el que está marcado. Si quieren, ordeno por impresiones o por posición.”

**Cómo usar:** click cabecera = ordenar · filtro arriba · WP / DR / NX abren pestaña.

---

### Slide 4 · Insights

**Contexto:** Puente entre “lista” y “abriamos una URL”. Habla tú; en pantalla solo bullets cortos.

**Qué decir:**  
“Tres lecturas. Una: mucho volumen en tours y nadie en página uno. Dos: en blogs el dolor es CTR, Things MP ya está cerca de página uno y casi no hace clic. Tres: en Analytics la gente llega más a packages que a la ficha suelta del trek.”

---

### Slide 5 · Salkantay en WP

**Contexto:** Piloto de dinero del lote. Precio 731. PSI del 28 ago. GA4: 13 sesiones vs 540 en packages.

**Qué decir:**  
“Salkantay cinco días en www. Mil doscientas impresiones, un clic, posición veintiséis. PageSpeed cincuenta y cinco, LCP seis coma ocho segundos. Trece sesiones contra quinientas cuarenta en packages. El informe de PageSpeed lo tengo abierto por si quieren entrar al link.”

**Links en slide:** tour live + PSI WP (precargado).

---

### Slide 6 · Problemas de ese tour

**Contexto:** Solo esta ficha. No mezclar aún con spam del sitio.

**Qué decir:**  
“En esta URL el peso y los plugins tiran el LCP. La posición es página tres. El schema está a medias. Y casi nadie aterriza directo aquí; llegan al hub.”

---

### Slide 7 · Problemas de mi lote

**Contexto:** 18 tours + 115 blogs. No repetir LCP del slide 6.

**Qué decir:**  
“En el bloque: cero tours en top 10. Humantay con volumen y posición sesenta y siete. En blogs, ochenta y tres sin clics. Things y Museums rankean y no convierten. Los ciento quince tienen la pelea de URL con categoría versus limpia.”

---

### Slide 8 · Problemas del sitio

**Contexto:** Plataforma completa. Spam ~24 URLs. 54 grupos canibalización. Medición sucia.

**Qué decir:**  
“Fuera de mi lote: spam en vip y apps, muchos plugins en otras fichas, cincuenta y cuatro grupos de canibalización en el Sheet, URLs en Search Console sin ficha, y el evento viejo de chat no es el same KPI que whatsapp_click, que van doce.”

---

### Slide 9 · Drupal general

**Contexto:** Reglas de migración, no demo de una URL.

**Qué decir:**  
“Al pasar a Drupal: mismo slug que WordPress, trescientos uno de blogs desde la URL con categoría, canonical única, la IP en noindex o con acceso, no reabrir agujeros tipo vip, fotos en JPEG porque Media Library a menudo no traga WebP, y titles desde el clipboard.”

---

### Slide 10 · Salkantay en Drupal

**Contexto:** Slug OK. Velocidad y schema aún no. PSI 13 se midió también como product/9 el 28 ago; alias actual es /tour/slug.

**Qué decir:**  
“Aquí ya está con el mismo path que WordPress, tabs y precio. El PageSpeed del veintiocho de agosto dio trece y LCP dieciocho segundos. Cero JSON-LD. Migrar el slug no es lo mismo que dejarla rápida.”

**Links:** tour Drupal + PSI Drupal (precargado).

---

### Slide 11 · Mejoras del piloto

**Contexto:** Qué hiciste tú / el pack. next. es techo, no tráfico.

**Qué decir:**  
“En el piloto: paridad de URL, HTML en tabs, title y meta listos, fotos con ALT. En next. la misma ficha da cien de PageSpeed y LCP uno coma cuatro, con schema y WhatsApp medible. next. sigue en noindex.”

---

### Slide 12 · Mejoras generales

**Contexto:** Cosas que el resto puede repetir. Things MP: editaste www; Drupal ya tiene el title; related aún puede apuntar mal (Lima) - dilo como hecho.

**Qué decir:**  
“Para todo el catálogo: checklist de cinco minutos, el CSV de redirects, el manual de medios, el auditor de fotos, tres blogs modelo, el title de Things MP ya cruzó a Drupal, y el tag limpio de WhatsApp.”

---

### Slide 13 · Mediciones

**Contexto:** Tabla comparativa. Abre pestañas PSI ya cargadas si piden ver el informe.

**Qué decir:**  
“Misma ficha, tres stacks. Cincuenta y cinco, trece y cien. LCP seis coma ocho, dieciocho y uno coma cuatro. Los links de PageSpeed están abajo; las pestañas ya tienen el informe.”

**No digas:** que next. generó clics en Google.

---

### Slide 14 · Drupal vs WP

**Contexto:** Por qué la pista oficial tiene sentido, sin vender humo de velocidad (aún pierde en PSI).

**Qué decir:**  
“Drupal nos ordena producto con Commerce y aliases claros, menos ruleta de plugins, y es el cutover acordado. WordPress ya mostró agujero de spam. Eso no borra que el staging hoy sigue lento.”

---

### Slide 15 · Límites

**Contexto:** Expectativas realistas SEO/GEO.

**Qué decir:**  
“Con Drupal sí podemos pedir URLs, snippets, redirects y media limpia. Pedir LCP de laboratorio tipo next. con Commerce pesado es otra pelea. GEO necesita schema y contenido claro; el CMS no lo inventa. Cambiar de CMS no arregla solo el CTR.”

---

### Slide 16 · Ideal (next. + CMS)

**Contexto:** Absorber dudas sin discurso de “informe estratégico”.

**Qué decir:**  
“El ideal que medimos: velocidad alta, schema en código, CMS con score de foto y contador SEO, WhatsApp como evento. Hoy es laboratorio. Sirve para ver el techo y para pasar specs a Drupal, no para decir que ya reemplazó www.”

---

### Slide 17 · Comparativa 3

**Contexto:** Cierre visual. Un minuto.

**Qué decir:**  
“WordPress trae el tráfico y el peso. Drupal ordena el pase. next. muestra el techo y no está indexado. Preguntas de comparación las vemos en los tres links.”

---

### Slide 18 · Entregables

**Contexto:** Si piden “pásame tu trabajo”, esta tabla. Explica 2–3 en voz alta; el resto se lee.

**Qué decir:**  
“Les dejo el CSV maestro, el HTML en tabs, el clipboard de titles, los cuatrocientos cincuenta y cuatro redirects, el script de fotos, el manual de medios y el score en el admin. Si quieren la carpeta, está en datos del sprint Drupal.”

**Rutas:** `pgt/03-seo/datos/drupal-sprint-jairo-2026-09-01/` · `redirects-blog-301.csv` · `03-seo/guias/MANUAL-MEDIOS-SEO-GEO.md`

---

## Preguntas típicas

| Pregunta | Respuesta corta |
|----------|-----------------|
| ¿Cuántos clics trajo next.? | Ninguno a propósito: noindex. |
| ¿Subió el CTR de Things MP? | Aún no tengo ventana GSC limpia para afirmarlo. |
| ¿Drupal no tiene blogs? | Sí: Things MP está; el title ya es el de www. |
| ¿Por qué no Belmond? | No está en el bloque 3. |
| ¿Cuándo es www Drupal? | Cuando el checklist de cutover esté en verde. |

---

## Números ancla (memorízalos)

- 18 tours · 115 blogs  
- Tours: 19.734 impr · pos 39,2 · 0 top 10  
- Salkantay: 1.218 impr · pos 26,8 · $731  
- PSI: 55 / 13 / 100 · LCP 6,8 / 18,2 / 1,4  
- GA4: 13 vs 540 packages · whatsapp_click = 12 (no el 91)
