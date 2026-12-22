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
    id: "fumigaciones-rosas", title: "Fumigaciones Rosas", category: "Motion graphics y producción", tone: "#405f79",
    cover: "media/fumigaciones/portada.jpg",
    summary: "Campañas audiovisuales para impulsar las ventas del servicio y comunicar información a clientes.",
    paragraphs: ["Colaboré con Fumigaciones Rosas en dos etapas. Realicé piezas verticales de motion graphics y participé en la producción de videos informativos grabados en 2025."],
    tags: ["After Effects", "Puppet", "Premiere Pro", "Motion graphics", "Dirección", "Producción"],
    caseStudy: {
      role: "Animación, dirección y edición",
      facts: [
        { label: "Estancias · 2024", value: "2 comerciales animados" },
        { label: "Estadía · 2025", value: "8 reels animados" },
        { label: "Video informativo", value: "3 piezas grabadas" }
      ],
      sections: [
        { heading: "Objetivo", text: "En 2024 buscamos atraer ventas durante la temporada de calor con contenido sobre plagas de verano. En 2025 la meta fue promover las ventas del servicio en general." },
        { heading: "Motion graphics", text: "Creé y edité los videos en After Effects. Animé los personajes con la técnica Puppet a partir de ilustraciones principales realizadas por otra persona. Usé IA para algunos personajes secundarios y recursos visuales. La composición final se realizó en Premiere Pro." },
        { heading: "Producción audiovisual", text: "En la producción de 2025 asumí la dirección, producción, grabación y edición. Grabé con un iPhone 15 Pro y un gimbal para celular. Utilicé After Effects para correcciones y Premiere Pro para la composición final y el color." },
        { heading: "Enfoque visual", text: "Tomé como referencia anuncios de servicios y negocios para dar a las piezas grabadas una presentación empresarial. Los videos informativos abordaron la presentación del servicio, errores comunes y mitos." }
      ]
    },
    mediaGroups: [
      { title: "Estancias · 2024", format: "vertical", items: [
        { src: "media/fumigaciones/estancias-1.mp4", poster: "media/fumigaciones/estancias-1.jpg", caption: "Comercial animado 1" },
        { src: "media/fumigaciones/estancias-2.mp4", poster: "media/fumigaciones/estancias-2.jpg", caption: "Comercial animado 2" }
      ] },
      { title: "Estadía · 2025", format: "vertical",
        items: Array.from({ length: 8 }, (_, i) => ({
          src: "media/fumigaciones/reel-" + (i + 1) + ".mp4",
          poster: "media/fumigaciones/reel-" + (i + 1) + ".jpg",
          caption: "Reel animado " + (i + 1)
        }))
      },
      { title: "Videos informativos · 2025", format: "horizontal", items: [
        { src: "media/fumigaciones/informativo-1.mp4", poster: "media/fumigaciones/informativo-1.jpg", caption: "Presentación" },
        { src: "media/fumigaciones/informativo-2.mp4", poster: "media/fumigaciones/informativo-2.jpg", caption: "Los 5 errores comunes" },
        { src: "media/fumigaciones/informativo-3.mp4", poster: "media/fumigaciones/informativo-3.jpg", caption: "Mitos sobre fumigación" }
      ] }
    ]
  },
  {
    id: "cenit-studios", title: "Cenit Studios", category: "Efectos visuales", tone: "#625478",
    cover: "media/cenit/portada-equipo.jpg", summary: "Colaboración audiovisual en iluminación, efectos visuales y detrás de cámaras.",
    paragraphs: ["Colaboré con Cenit Studios en distintos proyectos audiovisuales. Mi participación incluyó iluminación, efectos visuales, trabajo detrás de cámaras y dirección de VFX."],
    tags: ["VFX", "Dirección de VFX", "Iluminación", "Detrás de cámaras"],
    caseStudy: {
      role: "Director de VFX y colaborador audiovisual",
      facts: [
        { label: "Áreas", value: "VFX e iluminación" },
        { label: "Material público", value: "7 publicaciones" }
      ],
      sections: [
        { heading: "Iluminación", text: "Participé en la iluminación de una de las producciones compartidas en la galería." },
        { heading: "Dirección de VFX", text: "En una producción realizada durante varios días participé como director de VFX. Las publicaciones de proceso y el producto final se enlazan abajo." },
        { heading: "Colaboración en el set", text: "También colaboré en efectos visuales y detrás de cámaras en trabajos del estudio, incluidos proyectos realizados durante la universidad." }
      ]
    },
    gallery: [
      { type: "image", src: "media/cenit/equipo-rodaje.png", alt: "Equipo de rodaje reunido frente a la pantalla verde", caption: "Equipo de rodaje · día 1" }
    ],
    externalGroups: [
      { title: "Publicaciones del estudio", items: [
        { title: "Mamá, te extraño · publicación", poster: "media/cenit/corto.jpg", url: "https://www.instagram.com/p/C9V-29IP0Sw/?img_index=1" },
        { title: "Participación en iluminación", poster: "media/cenit/iluminacion.jpg", url: "https://www.instagram.com/p/CzFZHYppQtf/" }
      ] },
      { title: "Dirección de VFX", items: [
        { title: "Día 1 de rodaje", poster: "media/cenit/dia-1.jpg", url: "https://www.instagram.com/cenitestudios/reel/DVPRt6CCc8y/" },
        { title: "Día 2 de rodaje", poster: "media/cenit/dia-2.jpg", url: "https://www.instagram.com/cenitestudios/reel/DVZfImLiTzJ/" },
        { title: "Día 3 de rodaje", poster: "media/cenit/dia-3.jpg", url: "https://www.instagram.com/cenitestudios/reel/DVewT_SCUr8/" },
        { title: "Día 4 de rodaje", poster: "media/cenit/dia-4.jpg", url: "https://www.instagram.com/cenitestudios/reel/DVj5xDDiUQN/" },
        { title: "Producto final", poster: "media/cenit/final.jpg", url: "https://www.instagram.com/cenitestudios/reel/DYDqpyvJoZf/" }
      ] }
    ]
  },
  {
    id: "mockups", title: "Diseño y mockups", category: "Diseño gráfico", tone: "#76604e",
    cover: "media/mockups/smoothblend.jpg", summary: "Diseño gráfico, mockups y piezas promocionales para proyectos personales, marcas emergentes y la universidad.",
    paragraphs: ["Desarrollé diseños y presentaciones visuales principalmente en Photoshop. La selección reúne propuestas de producto y ejercicios gráficos universitarios."],
    tags: ["Photoshop", "Composición", "Tipografía", "Mockups", "Promocionales"],
    caseStudy: {
      role: "Diseño gráfico y creación de mockups",
      facts: [
        { label: "Herramienta principal", value: "Photoshop" },
        { label: "Producción", value: "NOVE 999 y Gothic Aether" }
      ],
      sections: [
        { heading: "Diseño y presentación", text: "Trabajé composiciones, tipografía y simulaciones de bordado para presentar diseños de producto mediante mockups. También preparé piezas promocionales." },
        { heading: "NOVE 999", text: "Diseñé la gorra 999 de mi marca NOVE y preparé sus vistas de presentación. El modelo llegó a producirse." },
        { heading: "Gothic Aether", text: "La marca proporcionó los recursos visuales. Mi trabajo consistió en integrarlos en una propuesta y entregar la presentación del diseño. Gothic fue el modelo que llegó a producirse." },
        { heading: "Ejercicios universitarios", text: "Collage y SmoothBlend forman parte de mis trabajos de composición y presentación gráfica realizados en la universidad." }
      ]
    },
    gallery: [
      { type: "image", src: "media/mockups/nove-vistas.jpg", alt: "Vistas del diseño NOVE 999", caption: "NOVE 999 · vistas" },
      { type: "image", src: "media/mockups/nove-frente.jpg", alt: "Vista frontal de la gorra 999", caption: "NOVE 999 · frente" },
      { type: "image", src: "media/mockups/nove-mockup.jpg", alt: "Mockup de la gorra 999", caption: "NOVE 999 · mockup" },
      { type: "image", src: "media/mockups/aether-gothic.jpg", alt: "Mockup de la prenda Gothic Aether", caption: "Aether · Gothic" },
      { type: "image", src: "media/mockups/collage.jpg", alt: "Collage universitario de elementos gráficos", caption: "Universidad · Collage" },
      { type: "image", src: "media/mockups/smoothblend.jpg", alt: "Composición promocional de SmoothBlend", caption: "Universidad · SmoothBlend" }
    ]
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
  },
  {
    id: "proyectos-academicos", title: "Proyectos académicos", category: "VFX y simulación", tone: "#566681",
    cover: "media/academico-vfx/practica-1.jpg",
    summary: "Selección de prácticas universitarias de composición visual y simulación dinámica.",
    paragraphs: ["Durante la universidad trabajé ejercicios de composición de efectos visuales y dinámicas. Esta selección reúne resultados de esas prácticas."],
    tags: ["Composición visual", "VFX", "Dinámicas", "Simulación"],
    caseStudy: {
      role: "Prácticas universitarias",
      facts: [{ label: "Áreas", value: "Composición y dinámicas" }],
      sections: [
        { heading: "Composición de efectos visuales", text: "Ejercicios de integración de personajes y fondos mediante composición visual. Las piezas muestran distintas escenas de la práctica." },
        { heading: "Simulación dinámica", text: "Prácticas de movimiento, fractura y colisión de objetos para explorar su comportamiento en una escena." }
      ]
    },
    mediaGroups: [
      { title: "Composición visual", items: Array.from({ length: 4 }, (_, i) => ({
        src: "media/academico-vfx/practica-" + (i + 1) + ".mp4",
        poster: "media/academico-vfx/practica-" + (i + 1) + ".jpg",
        caption: "Escena " + (i + 1)
      })) },
      { title: "Dinámicas", items: [
        { src: "media/academico-vfx/simulacion-fractura.mp4", poster: "media/academico-vfx/simulacion-fractura.jpg", caption: "Fractura de esfera" },
        { src: "media/academico-vfx/simulacion-cubos.mp4", poster: "media/academico-vfx/simulacion-cubos.jpg", caption: "Colisión de cubos" }
      ] }
    ]
  }
];
