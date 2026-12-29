# MaestroHome — Propuestas de landing

Sitio estático con la página índice y cinco propuestas visuales para la landing de MaestroHome (mantención y renovación de propiedades).

Publicado con GitHub Pages en: <https://jacktravolta.github.io/maestrohome.cl/>

## Contenido

| Archivo | Descripción |
| --- | --- |
| `index.html` | Índice con vista previa de las cinco propuestas. |
| `index1.html` | Propuesta 1 — Clásica (landing actual con modo día/noche). |
| `index2.html` | Propuesta 2 — Split corporativo. |
| `index3.html` | Propuesta 3 — Institucional. |
| `index4.html` | Propuesta 4 — Boutique minimal. |
| `index5.html` | Propuesta 5 — Bento corporativo. |
| `privacidad.html`, `terminos.html` | Páginas legales. |
| `assets/` | Hojas de estilo, scripts, fuentes e imágenes autoalojadas. |

## Características

- Paleta de marca: azul marino `#102F52`, turquesa `#079B9B`, blanco, niebla `#F2F5F7` y pizarra `#263746`.
- Tipografías Montserrat y Open Sans autoalojadas, sin dependencias externas ni analítica.
- Modo día/noche persistente (`localStorage`, clave `mh-theme`); respeta `prefers-color-scheme`.
- Carrusel-galería de seis piezas con miniaturas, flechas, contador, teclado, deslizamiento táctil y alternativa sin JavaScript.
- Diseño adaptable (escritorio, tableta y móvil) y enlaces de contacto por WhatsApp y correo.

## Formulario de contacto

El formulario envía a `api/contacto.php`, que no forma parte de este repositorio porque GitHub Pages solo sirve archivos estáticos. Cuando el envío por correo no está disponible, el formulario muestra un aviso y un enlace directo a WhatsApp con el mensaje ya redactado a partir de los datos ingresados.

El backend PHP con PHPMailer vive en el proyecto local (`site/api/`) y puede desplegarse en un hosting con PHP cuando se publique el dominio definitivo.

## Vista local

Al ser archivos estáticos, basta con servir esta carpeta:

```bash
python3 -m http.server 8088
```

Luego abrir <http://127.0.0.1:8088/>.

## SEO

- Título de 52 caracteres y meta description de 134 caracteres en las cinco propuestas.
- `canonical` autorreferente, `og:url`, Open Graph completo (`og:image` 1200×630) y tarjetas de Twitter en cada propuesta.
- Datos estructurados JSON-LD `Organization` con correo, teléfono, `areaServed` (Chile) y `contactPoint`.
- `sitemap.xml` con las cinco propuestas indexables y `robots.txt` apuntando al sitemap.
- `index.html` (índice) y las páginas legales usan `noindex` para no competir con las propuestas.
- Imágenes WebP con `srcset`, `sizes`, dimensiones explícitas, `loading="lazy"` y texto alternativo; preload de fuentes y de la imagen principal.

## Publicación

El contenido de este repositorio se genera desde la carpeta `site/` del proyecto local: se copia todo excepto `api/` (backend PHP) y se reemplaza la base `https://maestrohome.cl/` por `https://jacktravolta.github.io/maestrohome.cl/` en canonical, Open Graph, JSON-LD, `sitemap.xml` y `robots.txt`. GitHub Pages publica desde la rama `main`, carpeta raíz, con HTTPS forzado y `.nojekyll`.

## Pendientes antes de publicar en el dominio definitivo

- Confirmar razón social, RUT y domicilio para el footer legal.
- Confirmar comunas de cobertura y si se ofrece gasfitería (aparece en el collage de la galería).
- Reemplazar fotografías ilustrativas por fotografías reales cuando estén disponibles.
- Configurar el dominio `maestrohome.cl` (DNS y certificado) y recién entonces actualizar las URL canónicas, `sitemap.xml` y `og:image`.
