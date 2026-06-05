# Planificación Demo Web — Ursula's Boutique
> Documento de diseño y handoff para propuesta de sitio web fashion editorial

---

## 1. Visión Estratégica

Ursula's Boutique no es una tienda genérica — es una curaduría. La demo debe comunicar que detrás de cada pieza hay criterio, gusto y personalidad. El sitio no vende ropa: vende identidad y aspiración.

**Premisa de diseño:**
> La web debe sentirse como entrar a una boutique europea donde todo está cuidadosamente seleccionado — incluso el silencio.

**Palabras clave que guían cada decisión:**
`curado` · `aspiracional` · `minimal luxury` · `atemporal` · `cool` · `editorial` · `femenino sin ser rosado` · `confianza` · `exclusividad accesible`

---

### Decisión CRO #0 — Antes de diseñar

| Pregunta | Respuesta para Boutique |
|---|---|
| **Una acción principal** | Ver catálogo → contactar por WhatsApp para comprar/reservar pieza |
| **Visitante típico** | Mujer 20–40 años, activa en Instagram, busca diferenciarse de ropa masiva |
| **Mayor fricción** | "¿Tendrán mi talla?" "¿Puedo verlo en persona?" "¿Es caro?" |
| **Canal preferido** | WhatsApp (primero), Instagram DM (segundo) |

---

## 2. Design Tokens

### 2.1 Paleta de Color

Estética: **Minimal Luxury** — predominancia de blancos rotos, negro elegante, y un acento de color que define temporada.

| Token | Valor HEX | Nombre | Uso principal |
|-------|-----------|--------|---------------|
| `color-primary` | `#1A1A1A` | Negro editorial | Textos principales, barras, CTAs |
| `color-accent` | `#C8A882` | Dorado arena | CTAs de acción, acentos hover, detalles |
| `color-bg-base` | `#FAFAF8` | Blanco hueso | Fondo principal |
| `color-bg-soft` | `#F2EDE6` | Crema suave | Secciones alternas, tarjetas producto |
| `color-muted` | `#9A8F85` | Gris cálido | Textos secundarios, precios, labels |
| `color-text-light` | `#FAFAF8` | Blanco hueso (texto) | Texto sobre fondos oscuros |
| `color-border` | `#E0D9D0` | Borde neutro | Separadores, bordes de tarjeta |

**Regla cromática:** Fondos neutros siempre. El color `accent` aparece con moderación — en el hover del CTA, en la línea de acento del header, nunca como fondo masivo.

### 2.2 Tipografía

Estética: **Alto contraste serif-grotesque** — la mezcla de una serif elegante con una grotesca fría genera la tensión visual de lo fashion.

| Token | Familia | Peso | Tamaño ref. | Uso |
|-------|---------|------|-------------|-----|
| `font-display` | `Cormorant Garamond` | 300 italic | `clamp(5rem, 12vw, 11rem)` | Nombre de marca, hero, secciones clave |
| `font-heading` | `Cormorant Garamond` | 600 | `clamp(2rem, 4vw, 4rem)` | Subtítulos de sección |
| `font-subheading` | `Inter` / `DM Sans` | 400 | `0.75rem` | Labels uppercase, categorías, navegación |
| `font-body` | `Inter` | 300–400 | `0.9rem / 1.7 lh` | Descripciones, copy de producto |
| `font-price` | `Inter` | 500 | `1rem` | Precios, disponibilidad |

**Regla tipográfica:** La serif en italic es el alma visual de la boutique. El grotesque frío es el sistema. Nunca usar la serif en peso bold — su elegancia está en la ligereza.

Fuentes gratuitas (Google Fonts):
- **Display/Heading:** `Cormorant Garamond`
- **Body/UI:** `Inter` o `DM Sans`

### 2.3 Espaciado

| Token | Valor | Uso |
|-------|-------|-----|
| `spacing-xs` | `8px` | Gaps internos |
| `spacing-sm` | `16px` | Padding de etiquetas |
| `spacing-md` | `32px` | Padding interno de tarjetas |
| `spacing-lg` | `64px` | Entre elementos |
| `spacing-xl` | `96px` | Padding vertical de secciones |
| `spacing-2xl` | `160px` | Separación hero a primera sección |

**Regla:** Espacio negativo generoso = lujo percibido. Si algo se siente apretado, es demasiado apretado.

### 2.4 Efectos Visuales

| Token | Descripción técnica | Propósito |
|-------|---------------------|-----------|
| `effect-hover-scale` | `transform: scale(1.04)` en imágenes, `400ms ease` | Sensación táctil de "examinar la pieza" |
| `effect-overlay-dark` | `background: rgba(26,26,26,0.35)` sobre imagen | CTA sobre foto de producto |
| `effect-border-product` | `border: 1px solid color-border` | Definición delicada de tarjetas |
| `effect-transition` | `cubic-bezier(0.4, 0, 0.2, 1)` 350ms | Transiciones modernas y suaves |
| `effect-underline-accent` | `border-bottom: 1px solid color-accent` on hover | Hover de links de navegación |

---

## 3. Arquitectura de Secciones

```
┌─────────────────────────────┐
│  01 · HERO / PORTADA        │  Nombre + imagen editorial + CTA
├─────────────────────────────┤
│  02 · COLECCIÓN DESTACADA   │  Grid de productos hero de temporada
├─────────────────────────────┤
│  03 · LA BOUTIQUE           │  Historia y filosofía de curaduría
├─────────────────────────────┤
│  04 · LOOKBOOK / GALERÍA    │  Editorial mood — ropa puesta, lifestyle
├─────────────────────────────┤
│  05 · CTA PRINCIPAL         │  "¿Encontraste algo?" → WhatsApp directo
├─────────────────────────────┤
│  06 · INFO PRÁCTICA + FOOTER│  Dirección, horario, redes, contacto
└─────────────────────────────┘
```

### Flujo narrativo CRO:
**Impacta** (Hero) → **Seduce** (Colección) → **Genera confianza** (Boutique) → **Enamora** (Lookbook) → **Convierte** (CTA WhatsApp) → **Facilita la llegada** (Info)

---

## 4. Specs por Sección

---

### SECCIÓN 01 — Hero / Portada

**Concepto CRO:** El visitante debe saber en 3 segundos: "esto es para mí." La imagen y el nombre de la boutique comunican el nivel. El CTA lleva a catálogo o directamente a WhatsApp.

**Layout:**
- Split screen: 50% tipografía (izq.) + 50% imagen de producto editorial (der.)
- Alternativa mobile: imagen full con overlay y texto encima
- Altura: `100svh`

**Componentes:**

| Elemento | Especificación |
|----------|----------------|
| Nombre boutique | `font-display` italic, `clamp(4rem, 9vw, 9rem)`, color `color-primary` |
| Tagline | `font-subheading` uppercase, `letter-spacing: 0.3em`, `0.7rem`, color `color-muted` |
| CTA principal | Botón outline negro → relleno al hover. Texto: `"Ver colección →"` o `"Escríbenos →"` |
| Imagen | Modelo/lifestyle editorial, neutros, bien iluminada. `object-fit: cover`. Sin filtro. |
| Acento visual | Línea fina `color-accent` horizontal, 1px, ancho 60px, sobre el tagline |
| Navbar | Logo (izq.) + links: Colección · Lookbook · Contacto + botón `"Ir a WhatsApp"` (der.) |

**Motion:**

| Elemento | Trigger | Animación | Duración |
|----------|---------|-----------|----------|
| Nombre marca | Page load | Fade in + slide up | 800ms |
| Tagline | Load + 150ms | Fade in | 600ms |
| CTA | Load + 300ms | Fade in | 500ms |
| Imagen | Page load | Scale 1.05 → 1 | 1200ms |

---

### SECCIÓN 02 — Colección Destacada

**Concepto CRO:** La razón por la que alguien entraría a la tienda. Piezas clave de temporada presentadas de forma que generen deseo. Cada tarjeta termina en WhatsApp para consultar disponibilidad/talla.

**Layout:**
- Grid 3 columnas (desktop) / 2 columnas (tablet) / 1 columna (mobile)
- Label de sección encima: `"COLECCIÓN · TEMPORADA"` en `font-subheading` uppercase

**Componentes de tarjeta:**

| Elemento | Especificación |
|----------|----------------|
| Imagen producto | Cuadrada (1:1) o 4:5 vertical. `object-fit: cover`. Hover: `effect-hover-scale` |
| Overlay CTA | Al hover: fondo `rgba(26,26,26,0.4)` + botón `"Consultar disponibilidad"` centrado, `color-text-light` |
| Nombre pieza | `font-heading`, `1.1rem`, debajo de la imagen |
| Precio | `font-price`, `color-muted` si es orientativo, o `color-primary` si es definido |
| Badge disponibilidad | `font-subheading` uppercase, `font-size: 0.65rem`, `"ÚLTIMAS PIEZAS"` si aplica |

**CTA de sección:**
> "¿Quieres ver más? Tenemos nuevas piezas cada semana."
> → Botón `"Ver todo en WhatsApp →"` (outline, `color-primary`)

**Motion:**
- Cards: scroll stagger, 100ms entre cada una, fade in + slide up suave

---

### SECCIÓN 03 — La Boutique (Brand Story)

**Concepto CRO:** Convierte desconocidos en clientes de confianza. No "Sobre Nosotros" — es un argumento de por qué esta boutique y no otra. Humaniza la marca.

**Layout:**
- Fondo `color-bg-soft`
- 2 columnas: imagen izquierda (foto de la boutique, interior o la dueña) + texto derecha
- Mobile: imagen arriba, texto abajo

**Componentes:**

| Elemento | Especificación |
|----------|----------------|
| Label | `font-subheading` uppercase, `color-accent`, `"NUESTRA HISTORIA"` |
| Título | `font-display` italic, 4–6 palabras, `clamp(2.5rem, 5vw, 5rem)` |
| Párrafo | `font-body`, 3–4 líneas máx, `line-height: 1.8` |
| Diferenciador | 3 bullets breves: ✓ Piezas seleccionadas ✓ Asesoría personalizada ✓ Envíos a domicilio |
| Imagen | Interior de tienda, lifestyle, o retrato de la dueña con las piezas |

**Copy sugerido (adaptar):**
> "Ursula's no es un catálogo — es una selección. Cada pieza pasa por un criterio de estilo antes de llegar a ti. Llevamos [X] años ayudando a mujeres salvadoreñas a encontrar ropa que las represente de verdad."

---

### SECCIÓN 04 — Lookbook / Galería Editorial

**Concepto CRO:** El lookbook resuelve la mayor objeción: "¿Cómo se verá puesto?" Ver la ropa en contexto real acelera la decisión de compra.

**Layout:**
- Grid asimétrico editorial: mezcla de imágenes verticales y horizontales
- Fondo `color-bg-base`
- Label grande `"LOOKBOOK"` en `font-display` sobre el grid, parcialmente cortado

**Componentes:**

| Elemento | Especificación |
|----------|----------------|
| Imagen grande | Full-look lifestyle, mujer real, luz natural |
| Imagen detalle | Primer plano de tela, accesorio, zapato |
| Caption | `font-subheading` uppercase, `0.65rem`, nombre de pieza + `"→ Consultar"` link |
| Hover | Overlay suave con nombre de la pieza visible |

**Mobile:** Grid 2 columnas igual altura. Todas las imágenes mantienen `object-fit: cover`.

**Motion:**
- Stagger 120ms por imagen, fade in + scale sutil 1.02 → 1

---

### SECCIÓN 05 — CTA Principal

**Concepto CRO:** La conversión final. El botón más importante de la página. Copy emocional → acción directa por WhatsApp.

**Layout:**
- Full-width, centrado
- Fondo `color-primary` (negro)
- Tipografía `color-text-light`

**Componentes:**

| Elemento | Especificación |
|----------|----------------|
| Headline CTA | `font-display` italic, `clamp(3.5rem, 9vw, 8rem)`, 2–4 palabras. Ej: `"Tu próxima favorita"` |
| Subtexto | `font-body`, 1 oración. Ej: `"Escríbenos y te asesoramos para encontrar exactamente lo que buscas."` |
| Botón WhatsApp | Fondo `color-accent` (dorado arena). Texto negro. `"Escribir por WhatsApp →"`. Sin border-radius. |
| Link WhatsApp | `wa.me/503XXXXXXXX?text=Hola, vi la página y me interesa saber más sobre...` |

**Prueba social integrada:**
> "⭐⭐⭐⭐⭐ — Más de [X] clientas satisfechas en [ciudad]."
> En `font-subheading`, `color-muted`, debajo del botón.

---

### SECCIÓN 06 — Info Práctica + Footer

**Concepto CRO:** El 30% de visitantes mobile busca dirección u horario antes de decidir ir. Esta sección no puede fallar.

**Layout:**
- Fondo `color-bg-soft`
- 3 columnas: Marca / Horarios / Ubicación + Redes

**Componentes:**

| Elemento | Especificación |
|----------|----------------|
| Nombre boutique | `font-display` italic, grande |
| Tagline footer | `font-body` italic, `color-muted`, `opacity: 0.8` |
| Horarios | `font-subheading` uppercase, días y horas, `font-size: 0.8rem` |
| Dirección | `font-body`, link `href="maps.google.com/..."` con hover `color-accent` |
| Mapa embed | `<iframe>` Google Maps, altura 200px, borde `color-border` |
| WhatsApp fijo | Link flotante `wa.me/` visible en toda la página, posición `fixed bottom-right` |
| Redes sociales | Instagram principal. Iconos SVG, hover `color-accent` |

---

## 5. Navegación

```
[URSULA'S]          [Colección]  [Lookbook]  [Nosotros]  [Ir a WhatsApp →]
```

| Estado | Apariencia |
|--------|------------|
| Hero | Transparente, texto `color-primary` (fondo claro) |
| Scrolled >60px | Fondo `color-bg-base`, `box-shadow: 0 1px 0 color-border` |
| Mobile | Hamburger. Drawer derecho, fondo `color-bg-base`, links en `font-heading` |

---

## 6. Sistema de Motion

| Tipo | Duración | Easing | Uso |
|------|----------|--------|-----|
| Fade in | 500–800ms | `ease-out` | Entradas de texto |
| Slide up | 600ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Cards, secciones |
| Scale producto | 400ms | `ease-out` | Hover en imágenes de productos |
| Stagger | 100ms entre items | — | Grid de colección, lookbook |
| Navbar | 300ms | `ease` | Cambio de estado |

**Principio:** El movimiento es mínimo y preciso — no hay scroll effects decorativos. El foco está en el producto.

---

## 7. Responsive Strategy

| Breakpoint | Ajustes clave |
|------------|---------------|
| `> 1280px` | Split hero, grid 3 cols, tipografía máxima |
| `1024–1280px` | Layout base completo |
| `768–1024px` | Grid 2 cols, hero apilado |
| `< 768px` | Todo vertical, imagen hero arriba, grid colección 2 cols |
| `< 375px` | Tipografía display reduce, cards 1 columna |

---

## 8. Checklist CRO — Boutique

- [ ] ¿Se ve el CTA de WhatsApp en el hero sin scroll (mobile)?
- [ ] ¿Cada tarjeta de producto tiene una ruta clara hacia el contacto?
- [ ] ¿Las imágenes muestran la ropa *puesta*, no solo en percha?
- [ ] ¿Hay al menos 1 indicador de volumen/prueba social visible?
- [ ] ¿Los horarios y dirección están fáciles de encontrar?
- [ ] ¿El botón flotante de WhatsApp no tapa el contenido del producto?
- [ ] ¿El copy habla del cliente ("encontrar exactamente lo que buscas") antes que de la boutique?

---

## 9. Argumento de Venta para la Reunión

> "La mayoría de boutiques en El Salvador tiene Instagram — pero no tiene web. El problema de depender solo de redes es que el algoritmo decide quién te ve. Con un sitio propio, cuando alguien te busca en Google, te encuentra con una experiencia que ya comunica tu nivel antes de abrir la tienda. Eso convierte clics en visitas y visitas en clientas."

**Diferenciadores a destacar:**
- Grid de productos con CTA directo a WhatsApp (menos fricción que el link de bio)
- Lookbook que resuelve la objeción "no sé cómo se verá puesto"
- Info práctica prominente (dirección + horario) para convertir online → presencial
- Identidad visual coherente con Instagram de la boutique

---

*Documento LPZ · Demo Ursula's Boutique · 2026*
