---
title: "KPIs, OKRs, dashboards y cómo leer los datos para decidir"
description: "8.1 Métricas vs KPIs vs OKRs - Métrica: cualquier número medible (impresiones, likes, CTR). - KPI (Key Performance Indicator): la métrica que elegiste porque indica si vas bien hac…"
chapter: 8
part: "MEDICIÓN Y DATOS"
partId: parte-ii-medicion-y-datos
readingTime: 8
---

### 8.1 Métricas vs KPIs vs OKRs

- **Métrica:** cualquier número medible (impresiones, likes, CTR).
- **KPI (Key Performance Indicator):** la métrica que elegiste porque indica si vas bien hacia tu objetivo. Pocas, claras, con meta numérica.
- **OKR (Objectives and Key Results):** metodología de Intel y Google. Un **Objetivo** cualitativo e inspirador + 2–4 **Resultados Clave** medibles con fecha.

Ejemplo de OKR para un trimestre *(caso ilustrativo)*:
- **Objetivo:** Convertir la pauta en un canal predecible de clientes para la agencia.
- **KR1:** Generar 400 conversaciones de WhatsApp calificadas con costo ≤ S/5.
- **KR2:** Cerrar 40 clientes nuevos atribuibles a pauta con CAC ≤ S/120.
- **KR3:** Lanzar 60 creativos conceptualmente distintos y documentar 5 ángulos ganadores.
- **KR4:** Implementar envío de ventas del CRM a Meta con EMQ ≥ 6.

### 8.2 Vanity metrics vs métricas de negocio

| Vanity (no decides nada con ellas) | De diagnóstico (te dicen qué arreglar) | De negocio (te dicen si ganas) |
|---|---|---|
| Likes, seguidores, impresiones totales, "alcance increíble" | CPM, CTR de enlace, hook rate, hold rate, frecuencia, costo por landing page view, tasa de conversión | Ventas, ingresos, CPA, CAC, ROAS real, MER, margen, LTV |

⚠️ Reportar a un cliente "logramos 200,000 impresiones" sin decir cuántas ventas generaron es la forma más rápida de perder su confianza cuando el negocio no crece.

### 8.3 KPIs por objetivo

| Objetivo | KPI principal | KPIs de diagnóstico |
|---|---|---|
| Awareness | Alcance único a costo X, CPM, recordación (Brand Lift) | Frecuencia, ThruPlay, hook rate |
| Tráfico | Costo por landing page view (visita real con página cargada) | CTR enlace, tasa de rebote, tiempo en página |
| Mensajes (WhatsApp) | Costo por conversación iniciada → costo por venta | % de conversaciones respondidas <5 min, tasa de cierre |
| Leads | Costo por lead calificado (no por lead bruto) | Tasa de contacto, tasa de calificación, tasa de cierre |
| Ventas online | CPA, ROAS, MER | CTR, CVR, AOV, tasa de abandono de carrito |
| App | Costo por instalación, costo por registro/compra | Retención día 1/7/30 |

### 8.4 Métricas creativas de video (las que más usarás en 2026)

- **Hook rate (tasa de gancho / thumb-stop ratio)** = Reproducciones de 3 segundos ÷ Impresiones. Mide si el inicio detiene el scroll. 📊 Referencia práctica común: 25–30% es aceptable, 35%+ es muy bueno, depende de la ubicación.
- **Hold rate (tasa de retención)** = ThruPlays (15 s o completo si es más corto) ÷ Reproducciones de 3 s. Mide si el cuerpo retiene. 📊 Referencia: 10–20%+.
- **Retención por segundo:** la curva de audiencia de cada video. Donde cae en picada, ahí hay algo que corregir.
- **CTR de enlace:** mide si el mensaje genera acción.
- **Costo por resultado por anuncio:** la métrica final.

💡 **Diagnóstico creativo en 30 segundos:**
- Hook rate bajo → cambia los primeros 3 segundos (imagen inicial, primera frase, texto en pantalla).
- Hook alto, hold bajo → el inicio promete algo que el cuerpo no cumple, o el ritmo es lento.
- Hold alto, CTR bajo → el contenido entretiene pero no vende: falta oferta o CTA claro.
- CTR alto, conversión baja → problema en la landing, el precio, el WhatsApp o desalineación entre promesa y oferta.

### 8.5 Diagnóstico en cascada: el árbol de decisión

Cuando un resultado empeora, no toques nada hasta recorrer este árbol:

1. **¿Cambió algo externo?** Temporada, feriado, cambio de medición de la plataforma, caída de la web, pasarela de pago rota, se acabó el stock, nadie respondió WhatsApp el fin de semana, competencia con oferta agresiva, incidente reportado en el estado de Meta.
2. **¿Subió el CPM?** → Si es general en la cuenta: subasta/temporada. Si es de un anuncio: baja calidad o fatiga.
3. **¿Bajó el CTR?** → Fatiga creativa (sube frecuencia en la misma audiencia) o creativo débil.
4. **¿Bajó la tasa de conversión?** → Mira la landing, la oferta, los tiempos de respuesta, la calidad del tráfico por ubicación.
5. **¿Cambió la distribución por ubicación?** Revisa el desglose (*breakdown*) por ubicación: a veces el gasto migra a ubicaciones baratas con peor conversión (por ejemplo, Audience Network).
6. **¿Es ruido estadístico?** Con pocos datos, las variaciones diarias no significan nada.

### 8.6 Estadística mínima que necesitas

- **Tamaño de muestra:** con 3 ventas no puedes concluir nada. 📐 Regla práctica: no juzgues un anuncio por su CPA hasta que haya gastado entre 1 y 3 veces tu CPA objetivo; no declares ganador en una prueba A/B con menos de ~30–50 conversiones por variante si buscas confianza razonable.
- **Varianza diaria:** mira periodos de 3, 7 y 14 días, no días sueltos. Usa promedios móviles.
- **Significancia:** la probabilidad de que la diferencia observada no sea casualidad. Las pruebas A/B de Meta te dan un porcentaje de confianza.
- **Paradoja de Simpson:** una tendencia en el total puede invertirse al separar por segmento. Ejemplo: el CPA total sube, pero en cada ubicación bajó; lo que pasó es que el gasto se movió a una ubicación más cara. Siempre revisa desgloses antes de concluir.
- **Regresión a la media:** un anuncio que tuvo un día excepcional probablemente tendrá días normales después. No lo escales por un solo día bueno.
- **Correlación no es causalidad:** que las ventas subieran el mismo mes que lanzaste TikTok no prueba que TikTok las causó (quizás era quincena, o gratificación de julio).

### 8.7 Cómo configurar tus columnas en Ads Manager

📐 Configuración personalizada recomendada (guárdala como predeterminada):

1. Nombre, entrega (estado), estrategia de puja, presupuesto
2. Importe gastado
3. Resultados y costo por resultado (del evento que optimizas)
4. Alcance, impresiones, frecuencia
5. CPM
6. CTR (en el enlace) y CPC (en el enlace)
7. Visitas a la página de destino y costo por visita
8. Reproducciones de 3 s, ThruPlays (calcula hook y hold rate con columnas personalizadas)
9. Eventos del funnel: ver contenido, agregar al carrito, pago iniciado, compras, valor de compra
10. ROAS de compras
11. Conversaciones de mensajes iniciadas y costo
12. Diversidad creativa (métrica nueva de 2026, en desarrollo; regístrala junto al CPA para ver si predice algo)

Meta permite crear **métricas personalizadas** con fórmulas (por ejemplo, hook rate = reproducciones de 3 s ÷ impresiones).

### 8.8 Dashboards

- **Nivel 1 (pyme):** una hoja de cálculo semanal con inversión, resultados, CPA, ventas reales, MER, y comentarios de qué se cambió.
- **Nivel 2:** Looker Studio conectado a Meta Ads, Google Ads y GA4 (con conectores como Supermetrics, Windsor, Porter, o las APIs directas).
- **Nivel 3:** data warehouse (BigQuery, Supabase/Postgres) con ingesta automática vía API, modelo de datos propio y tableros (Cap. 22).

⚠️ **Trampa técnica 2026:** Meta cambió en varias ocasiones qué datos devuelve su API. Desde el 6 de agosto de 2026, los desgloses por dispositivo, por hora y por frecuencia requieren activación por cuenta; si no están activados, la API responde "éxito" pero con datos vacíos, y tu dashboard muestra ceros que parecen un colapso. Además, algunos datos únicos y por hora solo están disponibles por 13 meses. Regla: **un dashboard que de pronto muestra ceros casi siempre es un problema de datos, no de rendimiento.**

### 8.9 La tabla de decisiones "si ves X, haz Y"

| Si ves... | Probable causa | Acción |
|---|---|---|
| CPM muy alto desde el día 1 | Audiencia pequeña, anuncio de baja calidad, evento muy profundo | Amplía audiencia, mejora creativo, revisa calidad |
| CTR de enlace < 0.5% sostenido | Creativo no conecta | Nuevo concepto (no solo nuevo titular) |
| CTR alto, pocas visitas a la landing | Web lenta o rota, clics accidentales | Mide velocidad (idealmente carga < 3 s en móvil), revisa ubicaciones |
| Visitas altas, sin conversiones | Landing, oferta o precio | Alinea promesa del anuncio con la landing, simplifica el paso siguiente |
| Muchas conversaciones, pocas ventas | Respuesta lenta, mal guion de venta, público curioso | Mide tiempo de respuesta, guion, precalifica en el anuncio |
| Frecuencia > 3–4 en una semana en prospección con CTR cayendo | Fatiga | Nuevos conceptos, amplía audiencia |
| Un anuncio se lleva el 90% del gasto | El algoritmo eligió ganador | Normal. Si su CPA es bueno, déjalo; alimenta más conceptos para el relevo |
| "Aprendizaje limitado" | Pocos eventos | Consolida conjuntos, sube presupuesto u optimiza por evento más frecuente |
| Caída de resultados súbita en toda la cuenta | Cambio externo o de medición | Revisa el árbol del 8.5 antes de tocar campañas |

### Reglas prácticas del Capítulo 8

1. Máximo 3–5 KPIs por cliente o proyecto, con meta numérica.
2. Reporta en idioma de negocio: ventas, costo por cliente, retorno.
3. Recorre el árbol de diagnóstico antes de cambiar cualquier cosa.
4. No juzgues con pocos datos: espera volumen suficiente.
5. Cuando el dashboard muestra ceros, primero sospecha de los datos.
