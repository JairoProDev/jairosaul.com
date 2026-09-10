---
title: "Tracking: Pixel, Conversions API, eventos y la infraestructura de la señal"
description: "6.1 Por qué el tracking es el cimiento El algoritmo aprende de los eventos que le envías. Si no le dices quién compró, no puede buscar más compradores. Si le envías datos duplicado…"
chapter: 6
part: "MEDICIÓN Y DATOS"
partId: parte-ii-medicion-y-datos
readingTime: 7
---

### 6.1 Por qué el tracking es el cimiento

El algoritmo aprende de los eventos que le envías. Si no le dices quién compró, no puede buscar más compradores. Si le envías datos duplicados, cree que vendes el doble y optimiza mal. Si le envías eventos falsos (por ejemplo, contar como "compra" a quien solo abrió la página de gracias por error), aprende a buscar a la gente equivocada.

🔴 **La calidad de tu señal es el techo de tu rendimiento.** Ningún creativo genial compensa un tracking roto.

### 6.2 El vocabulario básico

- **Evento:** una acción que registras. Estándar de Meta: `PageView`, `ViewContent`, `Search`, `AddToCart`, `InitiateCheckout`, `AddPaymentInfo`, `Purchase`, `Lead`, `CompleteRegistration`, `Contact`, `Schedule`, `Subscribe`, `StartTrial`, entre otros. También puedes crear **eventos personalizados** y **conversiones personalizadas** (reglas sobre URLs o parámetros).
- **Parámetros:** datos que acompañan al evento: `value` (monto), `currency` (PEN), `content_ids` (productos), `content_type`.
- **Dataset:** en Meta, el contenedor unificado de eventos de web, app, offline y mensajería (antes se hablaba solo de "píxel").
- **Events Manager (Administrador de eventos):** donde ves, pruebas y diagnosticas eventos.

### 6.3 El Pixel (lado del navegador)

El **Meta Pixel** es un código JavaScript en tu web que dispara eventos desde el navegador del usuario. Ventajas: fácil de instalar (Shopify, WooCommerce, Tiendanube, Wix y otros lo integran en minutos). Desventajas: lo bloquean los bloqueadores de anuncios, las restricciones de iOS, las políticas de navegadores (Safari ITP limita cookies), y falla si la página carga lento o el usuario cierra antes.

📊 Es habitual que el píxel solo capture una parte de las conversiones reales; la brecha puede ser de 10% a más del 30% según el público y los dispositivos.

### 6.4 Conversions API (CAPI, lado del servidor)

**CAPI** envía los eventos desde tu servidor directamente a Meta. No depende del navegador. Formas de implementarla:

1. **Integración nativa** de la plataforma de ecommerce (Shopify, WooCommerce con plugin oficial, etc.). 📐 Si existe, úsala.
2. **Conversions API Gateway** (solución de Meta alojada en tu nube).
3. **Server-side Google Tag Manager (sGTM)**, alojado en tu servidor o con proveedores como Stape.
4. **Integración directa por código** (Cap. 22 tiene un ejemplo en Python).
5. **Socios / CRMs** que ya envían eventos (HubSpot, Zapier, Make, CRMs de WhatsApp).

🔴 **Deduplicación:** si envías el mismo evento por Pixel y por CAPI, Meta debe saber que es el mismo, o lo contará dos veces. Se logra enviando el mismo `event_name` y el mismo **`event_id`** desde ambos lados. Si ves que Meta reporta más compras de las que tuviste, lo primero que revisas es la deduplicación.

### 6.5 Event Match Quality (EMQ)

Meta califica de 0 a 10 qué tan bien puede vincular tus eventos con usuarios reales. Sube si envías (siempre **hasheados con SHA-256** cuando son datos personales): correo, teléfono, nombre, apellido, ciudad, país, código postal, `external_id` (ID del cliente en tu sistema), `fbp` y `fbc` (cookies de Meta), IP y user agent.

📐 Apunta a EMQ de 6 o más en tus eventos de compra y lead. Teléfono con código de país (51 para Perú) y correo son los que más suben la calidad en Latinoamérica, donde el teléfono (vía WhatsApp) es el identificador más común.

### 6.6 Conversiones offline y del CRM

Muchos negocios no venden en la web: venden por WhatsApp, por teléfono o en tienda. Si no le cuentas a Meta qué leads terminaron comprando, optimizará por leads baratos, no por clientes.

**Solución:** enviar eventos desde tu CRM (o una hoja bien llevada) de vuelta a Meta con CAPI: "este lead (teléfono hasheado) compró S/1,200 el día X". Meta tiene un objetivo de optimización para esto: **Leads de conversión** (*conversion leads*), que aprende de los leads que avanzan en tu funnel (calificado, cita, venta).

💡 **Para Latinoamérica este es el superpoder más subutilizado.** El 90% de pymes pauta a WhatsApp y nunca le dice a Meta quién compró. Quien cierra ese circuito optimiza por clientes reales mientras la competencia optimiza por curiosos.

### 6.7 Tracking de WhatsApp y mensajería

Las campañas *click-to-WhatsApp* (CTWA) miden de forma nativa "conversaciones iniciadas". Para medir compras que ocurren dentro del chat:

- Con **WhatsApp Business App** (la gratuita del celular): puedes etiquetar chats, pero la señal de compra de vuelta a Meta es limitada.
- Con **WhatsApp Business Platform (API)** a través de un proveedor (BSP) o CRM conversacional: puedes enviar eventos de mensajería (lead calificado, compra) a Meta vía **Conversions API for Business Messaging**, y optimizar campañas por compras que ocurren en el chat.

### 6.8 TikTok, Google y LinkedIn

- **TikTok:** TikTok Pixel + **Events API** (su equivalente a CAPI). Mismos principios: deduplicación con `event_id`, datos hasheados, calidad de coincidencia.
- **Google Ads:** etiqueta de Google (gtag) + **Enhanced Conversions** (datos hasheados de primera parte) + importación de conversiones offline desde CRM (con GCLID o datos de usuario). GA4 como analítica.
- **LinkedIn:** Insight Tag + **LinkedIn Conversions API**.

### 6.9 UTMs: tu seguro contra la atribución de las plataformas

Las **UTMs** son parámetros que agregas a los enlaces para que tu analítica (GA4, tu CRM, tu backend) sepa de dónde vino cada visita, independientemente de lo que diga la plataforma.

```
https://tutienda.pe/cafe?utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}
```

Meta y TikTok soportan **parámetros dinámicos** (entre dobles llaves) que se reemplazan automáticamente con el nombre real de campaña, conjunto y anuncio. 📐 Configúralos una vez en todos los anuncios. Combinados con una **convención de nombres** (Cap. 29), te permiten analizar rendimiento por creativo en tu propia base de datos.

Para WhatsApp: puedes pre-llenar el mensaje con un código ("Hola, vi el anuncio CAF-07") para saber qué anuncio generó cada chat, aun sin API.

### 6.10 Checklist de salud de tracking

- [ ] Dataset/píxel instalado y verificado en Events Manager.
- [ ] Dominio verificado en el Business Portfolio.
- [ ] CAPI activo en eventos clave (Purchase, Lead) con deduplicación por `event_id`.
- [ ] EMQ ≥ 6 en eventos clave.
- [ ] Moneda correcta (PEN) y valor dinámico en Purchase.
- [ ] Sin eventos disparándose dos veces (usa la herramienta *Test Events*).
- [ ] UTMs dinámicas en todos los anuncios.
- [ ] Conversiones offline/CRM enviándose al menos semanalmente (idealmente en tiempo real).
- [ ] GA4 recibiendo las mismas conversiones para comparar.
- [ ] Documentado qué evento significa qué (un "diccionario de eventos").

### 6.11 Privacidad y consentimiento en Perú

La **Ley N.° 29733, de Protección de Datos Personales**, y su nuevo reglamento (aprobado por Decreto Supremo N.° 016-2024-JUS, vigente desde 2025) regulan cómo recopilas y usas datos. Implicancias prácticas: informar en tu política de privacidad qué datos recopilas y con qué fin, obtener consentimiento para fines publicitarios cuando corresponda, no subir listas de clientes obtenidas sin consentimiento, y proteger las bases de datos. Si pautas a Europa (turismo), aplica además el GDPR y necesitas un banner de consentimiento real. ⚠️ Esto no es asesoría legal: consulta con un abogado para tu caso.

### Reglas prácticas del Capítulo 6

1. Pixel + CAPI + deduplicación es el mínimo en 2026, no un extra.
2. Envía teléfono con código de país y correo hasheados: suben la calidad de coincidencia.
3. Si vendes por WhatsApp o en tienda, devuelve las ventas a Meta. Es tu ventaja competitiva.
4. UTMs dinámicas en todo. Tu analítica propia es tu verdad de respaldo.
5. Revisa Events Manager cada semana. El tracking se rompe en silencio.

---
