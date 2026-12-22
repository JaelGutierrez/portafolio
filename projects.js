/* Edita este archivo para actualizar tus proyectos.
   cover: ruta de la portada, o "" para usar la portada abstracta.
   gallery: agrega tantos elementos como quieras.
   Ejemplos de elementos:
   { type: "image", src: "media/nove/portada.jpg", alt: "Carrusel de lanzamiento", caption: "Lanzamiento" },
   { type: "video", src: "media/nove/video.mp4", poster: "media/nove/preview.jpg", caption: "Video de campaña" }
   Usa rutas relativas al repositorio. Los archivos deben existir en GitHub.
*/
window.PORTFOLIO_PROJECTS = [
  {
    id: "nove", title: "NOVE", category: "Marca propia · Identidad", tone: "#354762",
    cover: "media/nove/frente.jpg", summary: "Marca personal de gorras para un público joven y adulto joven.",
    paragraphs: ["Creé NOVE como una marca personal de gorras. Desarrollé por mi cuenta su identidad visual, los diseños de producto y el contenido de lanzamiento."],
    tags: ["Identidad de marca", "Diseño de producto", "Dirección visual", "Video", "Shopify", "IA"],
    preview: {
      href: "nove-tienda.html", thumbnail: "media/nove/vista-shopify.jpg",
      title: "Tienda Shopify", description: "Reconstrucción aproximada de la portada a partir del tema Horizon exportado."
    },
    caseStudy: {
      role: "Fundador y diseñador creativo",
      status: "En pausa",
      facts: [
        { label: "Participación", value: "Proyecto individual" },
        { label: "Modelo vendido", value: "999 · 50 piezas" },
        { label: "Ventas", value: "50 vendidas en Mexicali" }
      ],
      sections: [
        { heading: "Concepto", text: "Busqué diferenciarme de las gorras que veía en el mercado. Quería que cada diseño tuviera una idea detrás y que los detalles visuales aportaran significado al producto." },
        { heading: "Identidad y ejecución", text: "Diseñé los logotipos, las gorras y las piezas gráficas y audiovisuales. La 999 fue el único modelo comercializado. Su campaña combinó tipografía de inspiración gótica y composiciones con la Tierra y el espacio." },
        { heading: "Tienda en Shopify", text: "Usé ChatGPT y la IA de Shopify para crear la web y personalizar el tema Horizon. También recurrí a la IA para mejorar la calidad de imágenes y apoyarme en algunos dibujos." },
        { heading: "Lanzamiento y resultados", text: "Preparé contenido para redes sociales. La respuesta en redes fue variable. Las 50 piezas de la 999 se vendieron localmente en Mexicali, fuera de las aplicaciones. Los demás diseños quedaron como conceptos sin lanzar." },
        { heading: "Estado actual", text: "NOVE sigue siendo un proyecto personal y actualmente está en pausa." }
      ]
    },
    gallery: [
      { type: "image", src: "media/nove/lanzamiento.jpg", alt: "Composición de lanzamiento de las gorras NOVE sobre la Tierra", caption: "Pieza de lanzamiento" },
      { type: "image", src: "media/nove/frente.jpg", alt: "Vista frontal de la gorra negra NOVE", caption: "Vista frontal" },
      { type: "image", src: "media/nove/perfil.jpg", alt: "Vista lateral de la gorra con tipografía blanca", caption: "Vista lateral" },
      { type: "image", src: "media/nove/trasera.jpg", alt: "Vista trasera de la gorra con el símbolo de NOVE", caption: "Vista trasera" },
      { type: "video", src: "media/nove/campana.mp4", poster: "media/nove/video-portada.jpg", caption: "Video de campaña" }
    ]
  },
  {
    id: "fumigaciones-rosas", title: "Fumigaciones Rosas", category: "Video y animación", tone: "#405f79",
    cover: "", summary: "Animación vertical y producción de un video publicitario.",
    paragraphs: ["Durante las estancias a mediados de 2024 realicé cinco videos animados verticales para TikTok.", "En la estadía a finales de 2025 grabé, edité y dirigí un video publicitario horizontal."],
    tags: ["Animación", "Dirección", "Edición"], gallery: []
  },
  {
    id: "cenit-studios", title: "Cenit Studios", category: "Efectos visuales", tone: "#625478",
    cover: "", summary: "Colaboración como director de VFX en proyectos del estudio.",
    paragraphs: ["Colaboré como director de VFX en varios proyectos de Cenit Studios."],
    tags: ["VFX", "Dirección"], gallery: []
  },
  {
    id: "mockups", title: "Diseño y mockups", category: "Diseño gráfico", tone: "#76604e",
    cover: "", summary: "Composición, tipografía y bordado simulado en mockups de gorras.",
    paragraphs: ["Diseño gráfico y creación de mockups de producto para gorras, con trabajo de composición, tipografía y bordado simulado."],
    tags: ["Composición", "Tipografía", "Mockups"], gallery: []
  },
  {
    id: "fusion-print", title: "Fusion Print", category: "Diseño para impresión", tone: "#416764",
    cover: "", summary: "Diseño y adaptación de archivos para distintos materiales.",
    paragraphs: ["Trabajé como diseñador temporal en noviembre de 2026. Realicé distintos diseños y ajusté sus tamaños según el material para reducir el desperdicio."],
    tags: ["Diseño", "Impresión"], gallery: []
  },
  {
    id: "gestion-comunidad", title: "Contenido y comunidad", category: "Redes sociales", tone: "#485a87",
    cover: "", summary: "Publicación diaria y gestión de una comunidad de más de 36 mil seguidores.",
    paragraphs: ["Gestión de contenido y comunidad de una página de Facebook con más de 36 mil seguidores, con publicaciones diarias."],
    tags: ["Facebook", "Gestión de comunidad"], gallery: []
  },
  {
    id: "contenido-ia", title: "Contenido con IA", category: "Imagen y video", tone: "#6a4d70",
    cover: "", summary: "Imágenes y videos personalizados desde cero para marcas y negocios.",
    paragraphs: ["Creación de imágenes y videos con IA, personalizados desde cero para marcas y negocios."],
    tags: ["Generación de imagen", "Video con IA"], gallery: []
  }
];
