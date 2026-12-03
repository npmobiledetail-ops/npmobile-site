# Revisora SEO – NP Mobile Detail (aprobado por Nelson el 2-dic-2026)

Toda página nueva pasa por DOS revisiones antes de publicarse:

1. **Automática:** `python3 seo/revisar_pagina.py archivo.html` debe salir APROBADA.
2. **De criterio (Claude):** revisar la lista de abajo y anotar el resultado en `seo/registro.md`.

Si falla, se corrige y se revisa una vez más. Si vuelve a fallar, NO se publica y va al reporte para Nelson.

## Datos reales
- Precios iguales a `js/services.js` (es la misma lista que usa el bot). Nunca inventar precios ni descuentos.
- Teléfono solo (904) 664-7220. Nunca el celular personal.
- Horario real: lunes a jueves y sábado, citas a las 7:00 AM y 10:00 AM.
- Solo zonas dentro de 15 millas del ZIP 32250 (lista en `revisar_pagina.py`). Verificar la distancia antes de crear la página.
- Nada inventado: ni reseñas, ni número de reseñas, ni años de experiencia, ni resultados, ni garantías.

## SEO
- Una palabra clave principal con ciudad o zona (ej. "mobile detailing Neptune Beach").
- Título de máx. 60 caracteres, meta descripción de máx. 155, un solo H1.
- Canonical a https://npmobile.co/<slug>, enlace a reservar (/#quiz-top).
- Datos estructurados: AutoWash/LocalBusiness con el @id https://npmobile.co/#business, Service con areaServed, BreadcrumbList y FAQPage si hay preguntas.
- Nada de páginas clonadas: cada zona necesita contenido propio (calles, tipo de vivienda, condiciones reales de esa zona). Si solo cambia el nombre de la zona, se rechaza.
- Incluir `<script src="/js/services.js"></script>` antes de cerrar el body: así, si el cliente llega desde Google y reserva, GHL guarda utm_medium=organic, utm_campaign=seo y utm_content=<página> en el contacto.
- Agregar la página a `sitemap.xml` y enlazarla desde la sección "Areas We Serve" de la portada.

## Calidad
- Inglés natural, tono de la marca: premium y cercano.
- Mínimo 600 palabras.
- Útil para el cliente (qué servicio le conviene, qué preparar, preguntas reales).

## Seguridad
- No mencionar GHL ni herramientas internas.
- No usar fotos de otros negocios.
- No prometer lo que no se puede cumplir (días, horarios, zonas, resultados).

## Orden de las próximas piezas (una por semana)
1. ~~Jacksonville Beach~~ (2-dic-2026)
2. Ponte Vedra Beach
3. Neptune Beach
4. Atlantic Beach
5. Nocatee
6. Página de servicio: Ceramic Coating Jacksonville
7. Southside / St. Johns Town Center
8. Palm Valley
9. Página de servicio: Interior Detailing Jacksonville
10. Mayport
