# CLAUDE.md — Ursula's Boutique

## Contexto del proyecto

Lee `planificacion-demo.md` **antes de escribir cualquier línea de código**.
Es el documento de referencia absoluta para todas las decisiones de diseño, paleta, tipografía, secciones y copy.

Lee también `../../05 - Recursos y Guias/CRO_Checklist_LPZ.md` como checklist de verificación al finalizar.
Lee `../../05 - Recursos y Guias/SEO_Tecnico_LPZ.md` para implementar correctamente el `<head>`, Open Graph, Schema.org y las reglas de rendimiento.

---

## Estructura de archivos

Genera exactamente esta estructura. No crear archivos fuera de ella:

```
Ursula's Boutique/
├── CLAUDE.md               ← este archivo (no modificar)
├── planificacion-demo.md   ← referencia de diseño (no modificar)
├── index.html
├── css/
│   └── styles.css
└── js/
    └── main.js
```

---

## Reglas de arquitectura

### index.html
- Solo estructura semántica: `<header>`, `<main>`, `<section>`, `<footer>`
- Sin estilos inline. Sin `<style>` en el `<head>` (todo va en `css/styles.css`)
- Sin `<script>` inline. Solo `<script src="js/main.js" defer></script>` al final del `<body>`
- Link a Google Fonts en el `<head>` (fuentes especificadas en el planificacion-demo.md)
- Cada sección con un `id` descriptivo para anclas de navegación
- Atributos `alt` descriptivos en todas las imágenes

### css/styles.css
- Abrir con las **CSS custom properties** (variables) de todos los design tokens del planificacion-demo.md:
  ```css
  :root {
    --color-primary: ...;
    --color-accent: ...;
    /* etc. */
    --font-display: ...;
    --spacing-xl: ...;
    /* etc. */
  }
  ```
- Organización en este orden:
  1. Reset / base (`*, body, html`)
  2. Custom properties (`:root`)
  3. Tipografía global
  4. Componentes reutilizables (botones, badges, labels)
  5. Navbar
  6. Secciones en orden de aparición
  7. Footer
  8. Utilidades y animaciones
  9. Media queries al final, agrupadas por breakpoint
- **Mobile-first**: los estilos base son para mobile. Los breakpoints con `min-width` añaden complejidad.
- Sin librerías CSS externas. Solo Google Fonts como CDN externo.

### js/main.js
- Sin frameworks ni librerías. Vanilla JS únicamente.
- Responsabilidades del archivo:
  1. **Intersection Observer** para todas las animaciones de entrada al scroll
  2. **Navbar** — cambio de estado al scroll (transparente → sólido)
  3. **Menú mobile** — toggle del drawer/hamburger
  4. **WhatsApp flotante** — comportamiento si aplica
  5. **Formulario** — validación básica y estado de envío si hay formulario
- Usar `document.addEventListener('DOMContentLoaded', ...)` como wrapper principal
- Respetar `prefers-reduced-motion`: desactivar animaciones de Intersection Observer si el usuario lo solicita
  ```js
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ```

---

## Recursos externos permitidos

| Recurso | Fuente | Uso |
|---------|--------|-----|
| Fuentes | Google Fonts (CDN) | Las especificadas en planificacion-demo.md |
| Imágenes | `https://images.unsplash.com/` | Con los términos de búsqueda del doc. Usar parámetro `?w=800&q=80` para optimizar. |
| Íconos | SVG inline en el HTML | Sin librerías de íconos externas |

**No usar:** jQuery, Bootstrap, Tailwind, GSAP, AOS, ni ninguna librería JS/CSS adicional.

---

## Imágenes placeholder

Usar URLs de Unsplash con este formato:
```
https://images.unsplash.com/photo-[ID]?w=800&q=80&fit=crop
```
Buscar fotos con los términos indicados en la sección de fotografía del planificacion-demo.md.
Todas las imágenes deben tener `loading="lazy"` excepto la del hero.

---

## CTAs de WhatsApp

Todos los botones y links de WhatsApp deben usar este formato:
```
https://wa.me/503XXXXXXXX?text=Hola%2C%20vi%20su%20p%C3%A1gina%20y%20...
```
El número `503XXXXXXXX` es un placeholder — dejarlo así en el demo.
El texto pre-llenado debe ser relevante al contexto de la sección donde aparece.

---

## Verificación final obligatoria

Antes de declarar el trabajo como completo, hacer este recorrido:

1. Abrir `index.html` en el navegador y verificar que carga sin errores de consola
2. Verificar que el `<head>` tiene todos los meta tags del SEO_Tecnico_LPZ.md (title, description, Open Graph, Schema.org)
3. Verificar que el Schema.org usa el tipo `ClothingStore`
4. Verificar que el preview de Open Graph es correcto (og:image de 1200×630px, og:title y og:description definidos)
2. Cambiar el viewport a 375px y verificar que el CTA principal es visible sin scroll
3. Verificar que el botón de WhatsApp flotante no tapa contenido importante en mobile
4. Recorrer `CRO_Checklist_LPZ.md` ítem por ítem y reportar el estado de cada sección
5. Confirmar que `css/styles.css` abre con las custom properties de los design tokens
6. Confirmar que `js/main.js` tiene el `prefers-reduced-motion` check implementado

Reportar los resultados de la verificación antes de terminar la sesión.
