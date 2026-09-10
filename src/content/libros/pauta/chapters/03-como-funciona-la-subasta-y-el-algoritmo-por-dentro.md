---
title: "Cómo funciona la subasta y el algoritmo por dentro"
description: "3.1 La idea central: no compras espacio, compras probabilidad Cada vez que alguien abre Instagram y está a punto de ver un anuncio, en milisegundos ocurre una subasta entre miles d…"
chapter: 3
part: "FUNDAMENTOS"
partId: parte-i-fundamentos
readingTime: 8
---

### 3.1 La idea central: no compras espacio, compras probabilidad

Cada vez que alguien abre Instagram y está a punto de ver un anuncio, en milisegundos ocurre una subasta entre miles de anunciantes que quieren mostrarle algo a esa persona. Meta no le da el espacio al que más paga, sino al que genera **más valor total**.

La fórmula pública de Meta es:

> **Valor total = Puja del anunciante × Tasa de acción estimada + Calidad del anuncio**

- **Puja del anunciante:** cuánto estás dispuesta a pagar por el resultado que elegiste (una compra, un lead, un mensaje). Si no pones una puja manual, Meta la calcula para gastar tu presupuesto obteniendo el máximo de resultados.
- **Tasa de acción estimada:** la probabilidad que calcula Meta de que *esa persona específica* haga *la acción que tú pediste* si ve *ese anuncio específico*. Aquí vive toda la IA.
- **Calidad del anuncio:** señales de si la gente disfruta o rechaza el anuncio (ocultarlo, reportarlo, reacciones negativas, *clickbait*, páginas de destino engañosas, retención de video).

💡 **Consecuencia práctica enorme:** un anuncio que la gente disfruta y que convierte puede ganar la subasta pagando la mitad que un competidor con un anuncio mediocre. **La calidad del creativo baja tu CPM.** Por eso dos anunciantes con el mismo presupuesto en la misma ciudad pueden tener costos por resultado que difieren 5 veces.

### 3.2 Cómo decide Meta qué anuncio mostrar: Lattice, Andromeda y GEM

En 2026 el sistema de Meta funciona en capas (versión simplificada para entenderlo):

1. **Recuperación (Andromeda):** de millones de anuncios elegibles, el sistema filtra en milisegundos unos pocos cientos o miles de candidatos relevantes para esa persona. Andromeda **"entiende" el contenido del anuncio** (qué hay en la imagen, qué dice el texto, qué promete la landing), no solo la configuración que tú pusiste.
2. **Ranking (GEM y modelos asociados):** de esos candidatos, un modelo gigantesco predice qué anuncio tiene la mayor probabilidad de generar el resultado buscado, aprendiendo de secuencias de comportamiento de la persona.
3. **Subasta final:** se aplica la fórmula de valor total y gana uno.
4. **Lattice** es la infraestructura de modelos unificados que alimenta todo esto: en vez de muchos modelos pequeños por objetivo o ubicación, grandes modelos compartidos que aprenden de todo el ecosistema.

**¿Por qué te importa?** Porque cambia qué funciona:

- **El creativo decide a quién llega el anuncio.** Si tu video muestra a una mamá joven preparando loncheras, Andromeda se lo mostrará a personas con perfil parecido, aunque no hayas segmentado "mamás". Si tu anuncio habla de "ahorro para mypes", llegará a dueños de pequeños negocios. *El creativo es la segmentación.*
- **Anuncios muy parecidos entre sí se agrupan.** Andromeda asigna algo parecido a un "Entity ID" a anuncios que considera conceptualmente iguales. Si subes 20 anuncios que son la misma foto con distinto titular, para el sistema son prácticamente **un solo anuncio** y compiten como uno. Solo anuncios **conceptualmente distintos** (distinto ángulo, persona, formato, emoción) le dan al algoritmo nuevas "puertas" hacia audiencias distintas.
- **Fragmentar mata.** Muchas campañas pequeñas con audiencias parecidas se roban datos entre sí. El sistema rinde mejor con estructuras consolidadas y muchos creativos distintos dentro. Según pruebas internas citadas por Meta, un conjunto de anuncios con 25 creativos generó 17% más conversiones a un costo 16% menor que cinco conjuntos con cinco creativos cada uno.

### 3.3 La fase de aprendizaje (learning phase)

Cada vez que lanzas un conjunto de anuncios (ad set) o le haces un cambio significativo, el sistema entra en **fase de aprendizaje**: explora a quién mostrarlo, en qué ubicaciones, a qué hora, con qué creativo. Durante esa fase el rendimiento es inestable y más caro.

- 📐 Meta sugiere alrededor de **50 eventos de optimización por conjunto de anuncios en 7 días** para salir de aprendizaje. Si no los alcanzas, verás el estado *"Aprendizaje limitado"* (*Learning limited*).
- **Cambios que reinician el aprendizaje** (cambios "significativos"): editar segmentación, creativo, evento de optimización, estrategia de puja, agregar un anuncio nuevo, pausar el conjunto por más de 7 días, cambios grandes de presupuesto.
- ⚠️ **Trampa clásica:** "Esto no funciona" al día 2, y cambias todo. Reinicias el aprendizaje, vuelve a ser caro, cambias otra vez... Nunca sales del bucle y concluyes que "Facebook no sirve".

🔴 **La implicación para pymes (casi nadie la explica):** si tu costo por venta es S/60 y necesitas 50 ventas por semana para salir de aprendizaje, necesitas invertir unos S/3,000 por semana en ese conjunto. La mayoría de pymes invierte S/300 al mes. **Solución:** optimiza por un evento más frecuente y más barato que igual esté cerca de la venta: conversaciones de WhatsApp, leads, "agregar al carrito", "iniciar pago". Esto se llama **subir en el funnel el evento de optimización**. Lo verás en detalle en el Cap. 10.

### 3.4 Pacing: cómo se gasta tu presupuesto

Meta no gasta tu presupuesto de forma pareja por hora. Lo distribuye buscando las oportunidades más baratas. Con presupuesto diario, puede gastar hasta 75% más en un día bueno y menos en uno malo, equilibrando en la semana (el tope semanal es 7 veces el presupuesto diario). Por eso no te asustes si un día gastó S/35 cuando pusiste S/20.

### 3.5 Por qué el CPM sube y baja

El CPM (costo por mil impresiones) no lo eliges tú: sale de la subasta. Suben los CPM cuando:

- Más anunciantes quieren la misma audiencia (temporadas: Día de la Madre, Fiestas Patrias, CyberWow, Black Friday, Navidad).
- Tu anuncio tiene baja calidad o baja tasa de acción estimada.
- Tu audiencia es pequeña o muy valiosa (retargeting de compradores, profesionales de alto ingreso).
- Optimizas por eventos profundos (compras) en vez de superficiales (alcance).

📊 **Referencias 2026 (orden de magnitud, no reglas):** según Triple Whale, el CPM mediano en Meta entre agosto de 2025 y julio de 2026, sobre 40,000 marcas mayormente estadounidenses, fue de US$15.06, con alza de 13% interanual. En Perú y buena parte de Latinoamérica los CPM suelen ser una fracción de eso: en cuentas de pymes es común observar CPM entre US$1 y US$5 según objetivo y temporada. Reels suele ser más barato que el Feed de Facebook. El cuarto trimestre (octubre–diciembre) suele costar 25–50% más que el primero. **Mide los tuyos**: tu benchmark más útil es tu propia cuenta de los últimos 90 días.

### 3.6 Cómo funciona el algoritmo de TikTok (resumen, detalle en Cap. 15)

TikTok es un **grafo de interés**, no un grafo social: no importa a quién sigues, importa qué ves hasta el final. El algoritmo prueba cada video (orgánico o anuncio) con un grupo pequeño, mide retención, repeticiones, compartidos, comentarios y seguimientos, y si funciona lo expande a grupos más grandes. En anuncios, la subasta es análoga a la de Meta: puja × tasa estimada × calidad/relevancia. La diferencia práctica: en TikTok, **un anuncio que no parece anuncio** (nativo, con sonido, con persona real) gana de forma mucho más marcada que en Meta.

### 3.7 Cómo funciona Google (para comparar)

En Google Search, el **Ad Rank** combina tu puja, la calidad esperada (CTR esperado, relevancia del anuncio, experiencia en la página de destino) y el contexto de la búsqueda. La gran diferencia: la persona te dio su intención con palabras. En redes, la plataforma infiere la intención con comportamiento.

### 3.8 El modelo mental que debes usar

Piensa en el algoritmo como un **vendedor extremadamente rápido pero sin contexto de tu negocio**:

- Sabe muchísimo sobre los usuarios.
- Aprende de lo que le das: el evento que eliges optimizar es literalmente lo que le pides que consiga.
- Si le das una señal pobre (optimizar por clics), te conseguirá clickeadores, no compradores.
- Si le das creativos pobres, no tiene con qué atraer a nadie.
- Si le das datos falsos o duplicados (eventos mal configurados), aprende basura.
- Si le cambias las instrucciones cada día, nunca aprende.

🔴 **La regla de oro del algoritmo:** *consigues exactamente lo que optimizas, no lo que querías.* Si optimizas por "interacción", tendrás likes de personas que nunca comprarán. Si optimizas por "leads" en un formulario fácil, tendrás leads baratos y basura. Elige el evento más cercano al dinero real que tu volumen permita.

### Reglas prácticas del Capítulo 3

1. La subasta premia calidad: mejorar el creativo es la forma más barata de bajar costos.
2. Anuncios parecidos cuentan como uno. Diversifica conceptos, no titulares.
3. Consolida estructura: menos conjuntos, más creativos distintos dentro.
4. Respeta la fase de aprendizaje: no toques un conjunto nuevo antes de 3–5 días salvo emergencia.
5. Optimiza por el evento más cercano a la venta que tu presupuesto pueda alimentar.

---
