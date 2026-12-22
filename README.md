# Portafolio de Jael Gutierrez

Sitio estático en HTML, CSS y JavaScript. No requiere instalación, compilación ni dependencias externas.

## Publicar en GitHub Pages

1. Descomprime el paquete y sube su contenido a la raíz de tu repositorio. `index.html` debe quedar en la raíz.
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch** y elige tu rama y la carpeta `/ (root)`.
4. Guarda y abre la dirección que muestre GitHub cuando termine la publicación.

Las rutas son relativas, por lo que el sitio también funciona dentro de la ruta de un repositorio.

## Añadir fotos y videos

1. Crea una carpeta `media/nove/` en el repositorio y sube tus archivos.
2. Abre `projects.js` y busca el proyecto con `id: "nove"`.
3. En `cover`, escribe la ruta de tu portada. En `gallery`, añade tantos elementos como necesites.

```js
cover: "media/nove/portada.jpg",
gallery: [
  { type: "image", src: "media/nove/carrusel-01.jpg", alt: "Primer diseño del lanzamiento", caption: "Carrusel de lanzamiento" },
  { type: "image", src: "media/nove/carrusel-02.jpg", alt: "Segundo diseño" },
  { type: "video", src: "media/nove/campana.mp4", poster: "media/nove/preview.jpg", caption: "Video de campaña" }
]
```

Los nombres del ejemplo son ilustrativos. Usa archivos reales y respeta mayúsculas y minúsculas. Para video, MP4 con H.264 suele tener buena compatibilidad. Comprime los archivos grandes antes de subirlos y revisa los límites de GitHub Pages.

Puedes modificar `title`, `category`, `paragraphs`, `tags` y `tone` en el mismo archivo. Conserva el `id` si ya compartiste el enlace. Para crear otro proyecto, copia un objeto completo y asigna un identificador único.

## Fichas y navegación

Cada tarjeta abre un popup con su contenido. El enlace «Abrir página del proyecto» lleva a una dirección compartible, por ejemplo `proyecto.html?id=nove`. Los visitantes pueden cerrar el popup con el botón, la tecla Escape o tocando fuera.

El sitio usa portadas abstractas mientras no agregues medios. No incluye fotos ni videos de muestra. El efecto del cursor se activa con un mouse y se reduce si el visitante prefiere movimiento reducido.

## Personalización

- `index.html` contiene el perfil, la formación, las habilidades y los enlaces de contacto.
- `styles.css` controla colores, tamaños y animaciones.
- `app.js` controla las fichas, galerías y el movimiento del cursor.
- `projects.js` contiene los datos de los proyectos.

## Foto y parallax de portada

1. Sube una foto horizontal a `media/hero/fondo.jpg`.
2. Sube tu recorte transparente a `media/hero/retrato.png`. Deja poco espacio vacío alrededor de la persona.
3. Edita `hero-config.js` con las rutas correspondientes.

```js
window.HERO_IMAGES = {
  background: "media/hero/fondo.jpg",
  portrait: "media/hero/retrato.png"
};
```

La foto horizontal se desvanece hacia el texto. El retrato se mueve en una capa independiente. El fondo general también responde al cursor. En pantallas táctiles y con movimiento reducido se muestra una composición estática. Si dejas las rutas vacías, aparece una ilustración abstracta.

Los reflejos de vidrio de la navegación, botones y tarjetas se ajustan en `styles.css`. Son efectos CSS y se adaptan al cursor cuando hay mouse.
