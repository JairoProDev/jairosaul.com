---
title: "Economía de la pauta: las matemáticas que deciden si ganas o pierdes"
description: "Este es el capítulo que separa a quien \"sabe hacer anuncios\" de quien puede decirle a un dueño de negocio, con números, si la pauta le está haciendo ganar o perder dinero. 5.1 Las…"
chapter: 5
part: "FUNDAMENTOS"
partId: parte-i-fundamentos
readingTime: 7
---

Este es el capítulo que separa a quien "sabe hacer anuncios" de quien puede decirle a un dueño de negocio, con números, si la pauta le está haciendo ganar o perder dinero.

### 5.1 Las métricas base

| Métrica | Fórmula | Qué te dice |
|---|---|---|
| **Impresiones** | — | Cuántas veces se mostró el anuncio (una persona puede ver varias) |
| **Alcance (reach)** | — | Cuántas personas únicas lo vieron |
| **Frecuencia** | Impresiones ÷ Alcance | Cuántas veces promedio lo vio cada persona |
| **CPM** | (Inversión ÷ Impresiones) × 1000 | Costo de mostrar el anuncio mil veces. Precio de la atención |
| **CTR** | Clics ÷ Impresiones | Qué tan atractivo es el anuncio para hacer clic |
| **CPC** | Inversión ÷ Clics | Costo por clic |
| **CVR (tasa de conversión)** | Conversiones ÷ Clics (o visitas) | Qué tan bien convierte lo que pasa después del clic |
| **CPA / CPL / costo por resultado** | Inversión ÷ Conversiones | Cuánto cuesta cada venta, lead o conversación |
| **AOV (ticket promedio)** | Ingresos ÷ Número de pedidos | Cuánto compra cada cliente por pedido |
| **ROAS** | Ingresos atribuidos ÷ Inversión | Retorno sobre la inversión publicitaria |

⚠️ **CTR "todos" vs CTR "en el enlace":** Meta muestra "CTR (todos)", que incluye cualquier clic (ver más, ampliar imagen, ir al perfil). El que importa para tráfico es **CTR en el enlace** (*outbound CTR* o *link CTR*). Siempre configura tus columnas con el de enlace.

### 5.2 La ecuación maestra

Toda la pauta de respuesta directa se reduce a esta ecuación:

> **CPA = CPM ÷ (1000 × CTR × CVR)**

Ejemplo: CPM = S/12, CTR = 1.2% (0.012), CVR = 4% (0.04):
CPA = 12 ÷ (1000 × 0.012 × 0.04) = 12 ÷ 0.48 = **S/25 por venta**.

💡 **Por qué esta ecuación es poderosa:** te dice exactamente dónde está el problema. Si tu CPA es malo, es porque una de tres cosas falla:
- **CPM alto** → problema de subasta/audiencia/calidad del anuncio/temporada.
- **CTR bajo** → problema del creativo (no detiene el scroll o no genera deseo).
- **CVR bajo** → problema de oferta, precio, landing page, WhatsApp lento, confianza.

Y te dice qué palanca tiene más impacto: duplicar el CTR baja el CPA a la mitad, igual que duplicar la conversión. Mejorar la landing o la velocidad de respuesta por WhatsApp puede valer más que cualquier ajuste de campaña.

### 5.3 Rentabilidad: margen, ROAS de equilibrio y POAS

El ROAS por sí solo no dice si ganas dinero. Necesitas el margen.

- **Margen de contribución** = (Precio − Costo del producto − Costos variables como envío, comisión de pasarela, empaque) ÷ Precio.
- **ROAS de equilibrio (break-even ROAS)** = 1 ÷ Margen de contribución.

Ejemplo *(caso ilustrativo)*: una tienda de café de especialidad en Cusco vende bolsas a S/45. Costo del café, empaque y envío: S/27. Margen = (45 − 27) ÷ 45 = 40%. ROAS de equilibrio = 1 ÷ 0.40 = **2.5**. Si su pauta tiene ROAS 2.0, **pierde dinero en cada venta**, aunque el dashboard se vea "positivo". Si tiene ROAS 3.5, gana.

| Margen de contribución | ROAS de equilibrio | CPA máximo (con ticket S/100) |
|---|---|---|
| 20% | 5.0 | S/20 |
| 30% | 3.33 | S/30 |
| 40% | 2.5 | S/40 |
| 50% | 2.0 | S/50 |
| 60% | 1.67 | S/60 |
| 70% | 1.43 | S/70 |

- **CPA máximo de equilibrio** = Ticket promedio × Margen de contribución.
- **POAS (Profit on Ad Spend)** = Ganancia bruta atribuida ÷ Inversión. Más honesto que el ROAS porque ya descuenta costos. POAS > 1 = ganas.

### 5.4 MER: la métrica que no miente tanto

**MER (Marketing Efficiency Ratio)** o **ROAS blended** = Ingresos totales del negocio ÷ Inversión total en publicidad (todas las plataformas).

No depende de la atribución de ninguna plataforma. Si inviertes S/5,000 al mes y el negocio facturó S/40,000, tu MER es 8. Si subes la inversión a S/8,000 y la facturación sube a S/52,000, tu MER bajó a 6.5, pero ganaste S/12,000 más de facturación con S/3,000 más de inversión: el **MER incremental** de ese tramo es 4. Esta lógica marginal es la que usan los profesionales para decidir si seguir escalando (Cap. 7 y 14).

### 5.5 LTV, CAC y payback: pensar más allá de la primera venta

- **CAC (costo de adquisición de cliente)** = Inversión total en adquisición ÷ Clientes nuevos. Distinto del CPA: el CPA puede incluir recompras; el CAC mide solo clientes nuevos.
- **LTV (lifetime value)** = Ticket promedio × Frecuencia de compra × Tiempo de vida × Margen.
- **Relación LTV:CAC** — 📐 referencia común en startups: 3:1 o más es sano.
- **Payback** = cuántos meses tardas en recuperar el CAC con el margen que genera el cliente.

💡 **Por qué importa:** un negocio de suscripción (como Publicadis a S/300/mes) o una cafetería con clientes recurrentes puede permitirse perder dinero en la primera venta si el cliente regresa. Un negocio de compra única (una vez en la vida, como un tour a Machu Picchu para un extranjero) debe ser rentable en la primera venta. **El CPA que puedes pagar depende del LTV, no solo del primer ticket.**

Ejemplo *(caso ilustrativo)*: un SaaS para pymes cobra S/300/mes, margen bruto 80%, cliente promedio se queda 10 meses. LTV = 300 × 0.8 × 10 = S/2,400. Con LTV:CAC de 3:1, puede pagar hasta S/800 por cliente nuevo. Si el cierre de venta ocurre 1 de cada 5 reuniones, y 1 de cada 4 leads agenda reunión, puede pagar hasta S/800 ÷ 20 = **S/40 por lead**. Con eso diseñas la campaña.

### 5.6 Del objetivo de negocio al presupuesto (cálculo inverso)

La forma profesional de presupuestar es de atrás hacia adelante:

1. ¿Cuántas ventas necesitas? Ej.: 60 ventas al mes.
2. ¿Qué CPA puedes pagar? Ej.: S/35 máximo, objetivo S/25.
3. Presupuesto de pauta ≈ Ventas × CPA objetivo = 60 × 25 = **S/1,500/mes**.
4. ¿El funnel lo soporta? Con CVR de WhatsApp a venta de 20%, necesitas 300 conversaciones al mes. Si una conversación cuesta S/4, son S/1,200. Cuadra.
5. ¿La operación lo soporta? 300 conversaciones al mes son 10 por día. ¿Alguien puede responderlas en menos de 5 minutos?

🔴 **El paso 5 es donde mueren la mayoría de campañas de pymes latinoamericanas.** La pauta funciona, llegan mensajes, nadie contesta a tiempo, se enfrían, y el dueño concluye que "los de Facebook no compran".

### 5.7 Los rendimientos decrecientes

La relación entre inversión y resultados **no es lineal**. Los primeros soles compran a las personas más propensas a comprar; cada sol adicional compra personas un poco menos propensas. Por eso al duplicar el presupuesto rara vez duplicas las ventas. Las curvas de respuesta (Cap. 7, MMM) te dicen dónde está el punto en que el siguiente sol ya no es rentable.

📊 Tu tarea: registrar inversión y resultados semanales y buscar el punto donde el **CPA marginal** (lo que te costó cada venta adicional) supera tu CPA máximo.

### 5.8 Plantilla de unit economics en una hoja

| Variable | Valor | Fuente |
|---|---|---|
| Ticket promedio (AOV) | | Ventas reales |
| Costo del producto + variables | | Contabilidad |
| Margen de contribución % | | Cálculo |
| ROAS de equilibrio | 1 ÷ margen | Cálculo |
| CPA máximo | AOV × margen | Cálculo |
| Frecuencia de recompra anual | | CRM |
| LTV (margen) | | Cálculo |
| CAC objetivo | LTV ÷ 3 | Cálculo |
| Tasa de conversión lead→venta | | CRM / WhatsApp |
| Costo por lead máximo | CAC × tasa de cierre | Cálculo |
| Capacidad operativa (pedidos/día) | | Operación |

### Reglas prácticas del Capítulo 5

1. Nunca aceptes un ROAS como "bueno" sin conocer el margen.
2. Usa la ecuación CPA = CPM ÷ (1000 × CTR × CVR) para diagnosticar dónde está el problema.
3. Presupuesta de atrás hacia adelante: ventas necesarias × CPA objetivo.
4. Mide el MER del negocio completo, además del ROAS de cada plataforma.
5. Antes de escalar la pauta, asegúrate de que la operación pueda atender el volumen.
