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
    id: "nove", cardCover: "media/portadas/nove.jpg", title: "NOVE", category: "Marca propia · Identidad", tone: "#354762",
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
    id: "cenit-studios", cardCover: "media/portadas/cenit.jpg", title: "Cenit Studios", category: "Efectos visuales", tone: "#625478",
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
    id: "fumigaciones-rosas", cardCover: "media/portadas/fumigaciones.jpg", title: "Fumigaciones Rosas", category: "Motion graphics y producción", tone: "#405f79",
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
    id: "fusion-print", cardCover: "media/portadas/fusion-print-blur.jpg", title: "Fusion Print", category: "Diseño para impresión", tone: "#416764",
    cover: "media/fusion-print/restaurante-recreacion-blur.jpg", galleryFirst: true, photoIndex: true,
    summary: "Reconstrucción y adaptación de diseños para impresión en distintos formatos.",
    paragraphs: ["Trabajé como diseñador temporal en noviembre de 2026. Preparé diseños para lonas, coroplast y tabloides, ajustando medidas para aprovechar el material."],
    tags: ["Diseño gráfico", "Impresión", "Reconstrucción", "IA"],
    caseStudy: {
      role: "Diseñador temporal",
      facts: [
        { label: "Materiales", value: "Lonas, coroplast y tabloides" },
        { label: "Periodo", value: "Noviembre de 2026" }
      ],
      sections: [
        { heading: "Letrero veterinario", text: "El cliente había perdido los archivos. Reconstruí el diseño desde cero para un letrero de lona de gran formato, con apoyo de IA para recuperar la referencia visual. La foto de referencia se presenta con la marca y los datos de contacto difuminados." },
        { heading: "Letrero para restaurante", text: "Recreé el diseño siguiendo las indicaciones del cliente y utilizando los recursos que proporcionó. El logotipo se muestra difuminado en esta vista pública." },
        { heading: "Ajuste de medidas", text: "Adapté las dimensiones de los diseños al material disponible para aprovecharlo mejor y reducir el desperdicio." }
      ]
    },
    gallery: [
      { type: "image", src: "media/fusion-print/letrero-veterinario-blur.jpg", alt: "Referencia del letrero veterinario con marca difuminada", caption: "Letrero veterinario · referencia" },
      { type: "image", src: "media/fusion-print/restaurante-recreacion-blur.jpg", alt: "Recreación de letrero de restaurante con logotipo difuminado", caption: "Restaurante · logotipo difuminado" }
    ]
  },
  {
    id: "mockups", cardCover: "media/portadas/mockups.jpg", title: "Diseño y mockups", category: "Diseño gráfico", tone: "#76604e",
    cover: "media/mockups/nove-vistas.jpg", galleryFirst: true, photoIndex: true, summary: "Mockups de producto para NOVE y Aether.",
    paragraphs: ["Desarrollé diseños y presentaciones visuales principalmente en Photoshop. La selección reúne diseños de producto para NOVE y Aether."],
    tags: ["Photoshop", "Composición", "Tipografía", "Mockups"],
    caseStudy: {
      role: "Diseño gráfico y creación de mockups",
      facts: [
        { label: "Herramienta principal", value: "Photoshop" },
        { label: "Producción", value: "NOVE 999 y Gothic Aether" }
      ],
      sections: [
        { heading: "Diseño y presentación", text: "Trabajé composiciones, tipografía y simulaciones de bordado para presentar diseños de producto mediante mockups. " },
        { heading: "NOVE 999", text: "Diseñé la gorra 999 de mi marca NOVE y preparé sus vistas de presentación. El modelo llegó a producirse." },
        { heading: "Gothic Aether", text: "La marca proporcionó los recursos visuales. Mi trabajo consistió en integrarlos en una propuesta y entregar la presentación del diseño. Gothic fue el modelo que llegó a producirse." },
      ]
    },
    gallery: [
      { type: "image", src: "media/mockups/nove-vistas.jpg", alt: "Vistas del diseño NOVE 999", caption: "NOVE 999 · vistas" },
      { type: "image", src: "media/mockups/aether-gothic.jpg", alt: "Mockup de la prenda Gothic Aether", caption: "Aether · Gothic" }
    ]
  },
  {
    id: "contenido-ia", title: "Contenido con IA", category: "Imagen y video", tone: "#6a4d70",
    cardCover: "media/portadas/contenido-ia.jpg", cover: "media/contenido-ia/gorra-en-contexto.jpg",
    galleryFirst: true, galleryLabel: "Ver ejemplos ↓", photoIndex: true,
    summary: "Imágenes, videos y recursos visuales creados con IA para explorar conceptos y apoyar proyectos.",
    paragraphs: [
      "He utilizado herramientas de IA para visualizar ideas de producto, generar recursos y anticipar cómo puede verse una escena antes de producirla.",
      "Esta selección reúne visualizaciones de gorras, una propuesta de camiseta y un recurso realizado durante mi estadía. Los diseños de las gorras se muestran difuminados por privacidad."
    ],
    caseStudy: {
      role: "Dirección visual y generación de recursos",
      facts: [{ label: "Aplicaciones", value: "Producto, video y recursos visuales" }],
      sections: [
        { heading: "Visualización de producto", text: "Exploré imágenes de producto con apariencia realista a partir de referencias de gorras. Las zonas con diseños se difuminaron para esta publicación." },
        { heading: "Concepto audiovisual", text: "Generé una visualización de una camiseta para explorar la presentación de una idea de indumentaria que quedó como prueba." },
        { heading: "Recursos para producción", text: "Durante mi estadía utilicé IA para generar recursos visuales. El rompecabezas de Escenario 2 forma parte de ese trabajo." }
      ]
    },
    tags: ["Generación de imagen", "Video con IA", "Previsualización"],
    gallery: [
      { type: "image", src: "media/contenido-ia/gorra-en-contexto.jpg", caption: "Visualización de gorra en contexto · diseño difuminado" },
      { type: "image", src: "media/contenido-ia/base.jpg", caption: "Base de gorra para explorar visualizaciones" },
      { type: "image", src: "media/contenido-ia/gorra-blanco-frente.jpg", caption: "Gorra · vista frontal, bordado difuminado" },
      { type: "image", src: "media/contenido-ia/gorra-blanco-lateral.jpg", caption: "Gorra · vista lateral, bordado difuminado" },
      { type: "image", src: "media/contenido-ia/gorra-negro-frente.jpg", caption: "Gorra · variante negra frontal, bordado difuminado" },
      { type: "image", src: "media/contenido-ia/gorra-negro-trasero.jpg", caption: "Gorra · vista trasera, bordado difuminado" },
      { type: "image", src: "media/contenido-ia/rompecabezas.jpg", caption: "Rompecabezas · recurso de Escenario 2, Estancias" },
      { type: "video", src: "media/contenido-ia/camiseta-concepto.mp4", poster: "media/contenido-ia/camiseta-concepto.jpg", caption: "Camiseta · visualización de concepto con IA" }
    ]
  },
  {
      "id": "academico-vfx",
      "cardCover": "media/portadas/vfx.jpg",
      "group": "academic",
      "title": "VFX",
      "category": "Composición de efectos visuales",
      "tone": "#566681",
      "course": "Composición de efectos visuales",
      "cover": "media/academico-vfx/practica-1.jpg",
      "summary": "Prácticas universitarias de composición e integración de elementos visuales.",
      "paragraphs": [
        "Ejercicios de integración de personajes y fondos mediante composición visual. La selección reúne distintas escenas de la práctica."
      ],
      "tags": [
        "VFX",
        "Composición visual",
        "After Effects"
      ],
      "mediaGroups": [
        {
          "title": "Composición de efectos visuales",
          "items": [
            {
              "src": "media/academico-vfx/practica-1.mp4",
              "poster": "media/academico-vfx/practica-1.jpg",
              "caption": "Escena 1"
            },
            {
              "src": "media/academico-vfx/practica-2.mp4",
              "poster": "media/academico-vfx/practica-2.jpg",
              "caption": "Escena 2"
            },
            {
              "src": "media/academico-vfx/practica-3.mp4",
              "poster": "media/academico-vfx/practica-3.jpg",
              "caption": "Escena 3"
            },
            {
              "src": "media/academico-vfx/practica-4.mp4",
              "poster": "media/academico-vfx/practica-4.jpg",
              "caption": "Escena 4"
            }
          ]
        },
        {
          "title": "Proyectos de Composición de efectos visuales",
          "items": [
            {
              "src": "media/academico-video/nuestra-gran-huella.mp4",
              "poster": "media/academico-video/nuestra-gran-huella.jpg",
              "caption": "Nuestra gran huella"
            },
            {
              "src": "media/academico-video/el-ultimo-amanecer.mp4",
              "poster": "media/academico-video/el-ultimo-amanecer.jpg",
              "caption": "El Último Amanecer"
            }
          ]
        }
      ]
    },
    {
      "id": "academico-video",
      "group": "academic",
      "title": "Edición de video",
      "category": "Montaje audiovisual",
      "tone": "#66577d",
      "cover": "media/academico-video/demoreel.jpg",
      "summary": "Selección audiovisual y montaje de mi demoreel universitario.",
      "paragraphs": [
        "El demoreel reúne una selección de trabajos universitarios. Las piezas de Composición de efectos visuales y Motion Graphics se encuentran en sus respectivas áreas académicas."
      ],
      "tags": [
        "Edición",
        "Montaje",
        "Demoreel"
      ],
      "mediaGroups": [
        {
          "title": "Demoreel",
          "items": [
            {
              "src": "media/academico-video/demoreel.mp4",
              "poster": "media/academico-video/demoreel.jpg",
              "caption": "Demoreel universitario"
            }
          ]
        }
      ]
    },
    {
      "id": "academico-motion",
      "group": "academic",
      "title": "Motion Graphics",
      "category": "Videolyric animado",
      "tone": "#765883",
      "course": "Motion Graphics",
      "cover": "media/academico-video/psicodelica.jpg",
      "summary": "Videolyric animado realizado para la materia de Motion Graphics.",
      "paragraphs": [
        "Psicodélica fue un ejercicio universitario de videolyric animado. Utilicé Premiere Pro y After Effects en su realización y edición."
      ],
      "tags": [
        "Motion Graphics",
        "Videolyric",
        "After Effects",
        "Premiere Pro"
      ],
      "mediaGroups": [
        {
          "title": "Motion Graphics",
          "items": [
            {
              "src": "media/academico-video/psicodelica.mp4",
              "poster": "media/academico-video/psicodelica.jpg",
              "caption": "Psicodélica · videolyric"
            }
          ]
        }
      ]
    },
    {
      "id": "academico-imagen",
      "cardCover": "media/portadas/composicion.jpg",
      "group": "academic",
      "title": "Composición de imágenes",
      "category": "Diseño y composición",
      "tone": "#76604e",
      "cover": "media/academico-imagen/poster-ultimo-amanecer.jpg",
      "photoIndex": true,
      "summary": "Composición gráfica, collage y diseño de un póster cinematográfico.",
      "paragraphs": [
        "Una selección de ejercicios universitarios de composición de imágenes. El póster de El Último Amanecer reúne los elementos visuales en una pieza cinematográfica. El timelapse muestra parte del proceso."
      ],
      "tags": [
        "Composición",
        "Diseño gráfico",
        "Póster cinematográfico"
      ],
      "gallery": [
        {
          "type": "image",
          "src": "media/academico-imagen/poster-ultimo-amanecer.jpg",
          "alt": "Póster cinematográfico El Último Amanecer",
          "caption": "El Último Amanecer · póster",
          "course": "Composición de efectos visuales"
        },
        {
          "type": "image",
          "src": "media/academico-imagen/proceso-poster.jpg",
          "alt": "Desglose de elementos del póster",
          "caption": "Proceso del póster",
          "course": "Composición de efectos visuales"
        },
        {
          "type": "image",
          "src": "media/academico-vfx/collage.jpg",
          "alt": "Collage universitario de elementos gráficos",
          "caption": "Collage",
          "course": "Composición de imágenes"
        },
        {
          "type": "image",
          "src": "media/academico-vfx/smoothblend.jpg",
          "alt": "Composición promocional de SmoothBlend",
          "caption": "SmoothBlend",
          "course": "Composición de imágenes"
        }
      ],
      "mediaGroups": [
        {
          "title": "Proceso · Composición de efectos visuales",
          "items": [
            {
              "src": "media/academico-imagen/timelapse-poster.mp4",
              "poster": "media/academico-imagen/timelapse-poster.jpg",
              "caption": "Timelapse · El Último Amanecer"
            }
          ]
        }
      ]
    },
    {
      "id": "academico-3d",
      "cardCover": "media/portadas/3d.jpg",
      "group": "academic",
      "title": "3D y simulación",
      "category": "Maya y dinámicas",
      "tone": "#416764",
      "cover": "media/academico-3d/reloj.jpg",
      "photoIndex": true,
      "photoCourse": "Renderizado",
      "groupedCourses": true,
      "summary": "Prácticas universitarias de renderizado y dinámicas en 3D.",
      "paragraphs": [
        "En Renderizado trabajé materiales, iluminación y render sobre modelos proporcionados en clase. En Dinámicos y Fluidos utilicé simulaciones de física sobre modelos proporcionados para las prácticas."
      ],
      "tags": [
        "Maya",
        "3D",
        "Materiales",
        "Iluminación",
        "Render",
        "Dinámicas"
      ],
      "gallery": [
        {
          "type": "image",
          "src": "media/renders-maya/labubu-final.jpg",
          "caption": "Labubu · mapa de desplazamiento"
        },
        {
          "type": "image",
          "src": "media/renders-maya/labubu-perspectiva.jpg",
          "caption": "Labubu · iluminación y cabello con XGen"
        },
        {
          "type": "image",
          "src": "media/renders-maya/objetos-final.jpg",
          "caption": "Objetos 3D · render final"
        },
        {
          "type": "image",
          "src": "media/academico-3d/reloj.jpg",
          "alt": "Render de reloj",
          "caption": "Reloj"
        },
        {
          "type": "image",
          "src": "media/academico-3d/queso-vino.jpg",
          "alt": "Escena de queso y vino",
          "caption": "Queso y vino"
        },
        {
          "type": "image",
          "src": "media/academico-3d/sala.jpg",
          "alt": "Render de sala de estar",
          "caption": "Sala de estar"
        },
        {
          "type": "image",
          "src": "media/academico-3d/objetos.jpg",
          "alt": "Render de objetos 3D",
          "caption": "Objetos 3D"
        },
        {
          "type": "image",
          "src": "media/renders-maya/paleta-render.jpg",
          "caption": "Paleta · render de simulación"
        },
        {
          "type": "image",
          "src": "media/renders-maya/botella-render.jpg",
          "caption": "Botella · render de simulación"
        },
        {
          "type": "image",
          "src": "media/renders-maya/esferas-render.jpg",
          "caption": "Esferas · materiales"
        }
      ],
      "mediaGroups": [
        {
          "title": "Dinámicos y Fluidos",
          "description": "Simulaciones de física con modelos proporcionados en clase.",
          "items": [
            {
              "src": "media/academico-vfx/simulacion-fractura.mp4",
              "poster": "media/academico-vfx/simulacion-fractura.jpg",
              "caption": "Fractura de esfera"
            },
            {
              "src": "media/academico-vfx/simulacion-cubos.mp4",
              "poster": "media/academico-vfx/simulacion-cubos.jpg",
              "caption": "Colisión de cubos"
            }
          ]
        }
      ]
    },
    {
      "id": "academico-tecnicas-vfx",
      "group": "academic",
      "title": "Técnicas de composición",
      "category": "VFX · prácticas",
      "tone": "#566681",
      "cover": "media/academicos-extra/poster-animado.jpg",
      "summary": "Prácticas de composición, seguimiento y rotoscopia.",
      "paragraphs": [
        "Ejercicios de modos de fusión, seguimiento de cámara, rotoscopia y animación de un póster cinematográfico."
      ],
      "mediaGroups": [
        {
          "title": "Prácticas de VFX",
          "items": [
            {
              "src": "media/academicos-extra/fusion.mp4",
              "poster": "media/academicos-extra/fusion.jpg",
              "caption": "Días de Soledad · modos de fusión"
            },
            {
              "src": "media/academicos-extra/tracking.mp4",
              "poster": "media/academicos-extra/tracking.jpg",
              "caption": "Seguimiento de cámara"
            },
            {
              "src": "media/academicos-extra/rotoscopia.mp4",
              "poster": "media/academicos-extra/rotoscopia.jpg",
              "caption": "Pequeñas Acciones · rotoscopia"
            },
            {
              "src": "media/academicos-extra/poster-animado.mp4",
              "poster": "media/academicos-extra/poster-animado.jpg",
              "caption": "El Último Amanecer · póster animado"
            }
          ]
        }
      ],
      "tags": [
        "After Effects",
        "Composición",
        "Rotoscopia"
      ]
    },
    {
      "id": "academico-animacion-3d",
      "group": "academic",
      "title": "Animación 3D",
      "category": "Maya · movimiento",
      "tone": "#566681",
      "cover": "media/academicos-extra/mujer-mexicana.jpg",
      "summary": "Prácticas de animación y presentación de personajes en Maya.",
      "paragraphs": [
        "Selección de ejercicios de personajes y ciclos de movimiento. Los recursos de base pueden haber sido proporcionados para la práctica."
      ],
      "mediaGroups": [
        {
          "title": "Animación de personajes",
          "items": [
            {
              "src": "media/academicos-extra/mujer-mexicana.mp4",
              "poster": "media/academicos-extra/mujer-mexicana.jpg",
              "caption": "Mujer mexicana"
            },
            {
              "src": "media/academicos-extra/caminado-rig.mp4",
              "poster": "media/academicos-extra/caminado-rig.jpg",
              "caption": "Caminado · ciclo de personaje"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "Animación 3D"
      ]
    },
    {
      "id": "academico-rig",
      "group": "academic",
      "title": "Rig facial",
      "category": "Maya · controles y expresiones",
      "tone": "#566681",
      "cover": "media/academicos-extra/rig-facial-recortado.jpg",
      "summary": "Ejercicios de controles faciales y blendshapes.",
      "paragraphs": [
        "Exploración de expresiones y controles de un rig facial en Maya."
      ],
      "mediaGroups": [
        {
          "title": "Rig y expresiones",
          "items": [
            {
              "src": "media/academicos-extra/rig-facial-recortado.mp4",
              "poster": "media/academicos-extra/rig-facial-recortado.jpg",
              "caption": "Expresiones faciales"
            },
            {
              "src": "media/academicos-extra/blendshape.mp4",
              "poster": "media/academicos-extra/blendshape.jpg",
              "caption": "Blendshapes"
            },
            {
              "src": "media/academicos-extra/rig-playblast.mp4",
              "poster": "media/academicos-extra/rig-playblast.jpg",
              "caption": "Rig facial · playblast de controles"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "Rig facial",
        "Blendshapes"
      ]
    },
    {
      "id": "academico-ncloth",
      "group": "academic",
      "title": "Simulación de tela",
      "category": "Maya · nCloth",
      "tone": "#566681",
      "cover": "media/academicos-extra/puente.jpg",
      "summary": "Prácticas de tela y deformación con nCloth.",
      "paragraphs": [
        "Ejercicios de simulación aplicados a prendas y a un puente de tela."
      ],
      "mediaGroups": [
        {
          "title": "Dinámicas de tela",
          "items": [
            {
              "src": "media/academicos-extra/puente.mp4",
              "poster": "media/academicos-extra/puente.jpg",
              "caption": "Puente nCloth"
            },
            {
              "src": "media/academicos-extra/camisa.mp4",
              "poster": "media/academicos-extra/camisa.jpg",
              "caption": "Camisa"
            },
            {
              "src": "media/academicos-extra/faldas.mp4",
              "poster": "media/academicos-extra/faldas.jpg",
              "caption": "Faldas"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "nCloth",
        "Simulación"
      ]
    },
    {
      "id": "academico-fluidos",
      "group": "academic",
      "title": "Dinámicos y Fluidos",
      "category": "Maya · partículas y fluidos",
      "tone": "#566681",
      "cover": "media/academicos-extra/botella.jpg",
      "summary": "Simulaciones de partículas, fuego y líquidos en Maya.",
      "paragraphs": [
        "Prácticas de dinámica y fluidos realizadas sobre modelos de clase. La selección incluye simulaciones de fuego, líquidos y materiales viscosos."
      ],
      "mediaGroups": [
        {
          "title": "Fuego y partículas",
          "items": [
            {
              "src": "media/academicos-extra/cafe.mp4",
              "poster": "media/academicos-extra/cafe.jpg",
              "caption": "Taza de café"
            },
            {
              "src": "media/academicos-extra/chimenea.mp4",
              "poster": "media/academicos-extra/chimenea.jpg",
              "caption": "Chimenea"
            },
            {
              "src": "media/academicos-extra/vela.mp4",
              "poster": "media/academicos-extra/vela.jpg",
              "caption": "Vela"
            },
            {
              "src": "media/academicos-extra/fogata.mp4",
              "poster": "media/academicos-extra/fogata.jpg",
              "caption": "Fogata"
            }
          ]
        },
        {
          "title": "Líquidos",
          "items": [
            {
              "src": "media/academicos-extra/botella.mp4",
              "poster": "media/academicos-extra/botella.jpg",
              "caption": "Botella de agua"
            },
            {
              "src": "media/academicos-extra/miel.mp4",
              "poster": "media/academicos-extra/miel.jpg",
              "caption": "Miel"
            },
            {
              "src": "media/academicos-extra/paleta.mp4",
              "poster": "media/academicos-extra/paleta.jpg",
              "caption": "Paleta"
            },
            {
              "src": "media/academicos-extra/lavabo.mp4",
              "poster": "media/academicos-extra/lavabo.jpg",
              "caption": "Lavabo"
            }
          ]
        }
      ],
      "groupedCourses": true,
      "tags": [
        "Maya",
        "Dinámicos",
        "Fluidos"
      ]
    },
    {
      "id": "academico-diseno",
      "group": "academic",
      "title": "Composición gráfica",
      "category": "Diseño · piezas visuales",
      "tone": "#566681",
      "cover": "media/academicos-extra/sombra-del-caos.jpg",
      "summary": "Selección de composiciones y piezas gráficas universitarias.",
      "paragraphs": [
        "Exploraciones de composición visual, color y montaje para piezas gráficas."
      ],
      "gallery": [
        {
          "type": "image",
          "src": "media/academicos-extra/sombra-del-caos.jpg",
          "caption": "La Sombra del Caos"
        },
        {
          "type": "image",
          "src": "media/academicos-extra/paraiso.jpg",
          "caption": "Paraíso"
        },
        {
          "type": "image",
          "src": "media/academicos-extra/renovacion.jpg",
          "caption": "Renovación"
        },
        {
          "type": "image",
          "src": "media/academicos-extra/juntos.jpg",
          "caption": "Juntos"
        },
        {
          "type": "image",
          "src": "media/academicos-extra/cartel.jpg",
          "caption": "Cartel"
        }
      ],
      "photoIndex": true,
      "tags": [
        "Composición",
        "Diseño gráfico"
      ]
    },
    {
      "id": "academico-espacios",
      "group": "academic",
      "title": "Render de espacios",
      "category": "Maya · iluminación y materiales",
      "tone": "#566681",
      "cover": "media/academicos-extra/sala-front.jpg",
      "summary": "Práctica de visualización de una sala de estar.",
      "paragraphs": [
        "Trabajo de materiales, iluminación y renderizado en una escena de interiores con recursos de clase."
      ],
      "gallery": [
        {
          "type": "image",
          "src": "media/academicos-extra/sala-front.jpg",
          "caption": "Sala de estar · vista frontal"
        },
        {
          "type": "image",
          "src": "media/academicos-extra/sala-side.jpg",
          "caption": "Sala de estar · vista lateral"
        }
      ],
      "photoIndex": true,
      "tags": [
        "Maya",
        "Render",
        "Iluminación"
      ]
    },
    {
      "id": "academico-audio",
      "group": "academic",
      "title": "Edición de audio",
      "category": "Adobe Audition · mezcla",
      "tone": "#566681",
      "cover": "media/academicos-extra/audio-comercial.jpg",
      "summary": "Prácticas de edición, ecualización y mezcla de audio.",
      "paragraphs": [
        "Selección de ejercicios de Audition con mezcla y ecualización."
      ],
      "audioTracks": [
        {
          "src": "media/academicos-extra/audio-comercial.mp3",
          "poster": "media/academicos-extra/audio-comercial.jpg",
          "title": "Comercial"
        },
        {
          "src": "media/academicos-extra/audio-eq.mp3",
          "poster": "media/academicos-extra/audio-eq.jpg",
          "title": "Ecualización"
        },
        {
          "src": "media/academicos-extra/audio-rutina.mp3",
          "poster": "media/academicos-extra/audio-rutina.jpg",
          "title": "Morning Routine"
        }
      ],
      "tags": [
        "Audition",
        "Audio",
        "Mezcla"
      ]
    },
    {
      "id": "academico-labubu",
      "group": "academic",
      "title": "Labubu",
      "category": "Modelado y texturizado · Maya",
      "tone": "#66577d",
      "cover": "media/renders-maya/labubu-final.jpg",
      "summary": "Práctica de modelado y texturizado de un personaje.",
      "paragraphs": [
        "El render final muestra el personaje con su mapa de desplazamiento. El segundo render utiliza iluminación mejorada y cabello generado con XGen."
      ],
      "gallery": [
        {
          "type": "image",
          "src": "media/renders-maya/labubu-final.jpg",
          "caption": "Render final · mapa de desplazamiento"
        },
        {
          "type": "image",
          "src": "media/renders-maya/labubu-perspectiva.jpg",
          "caption": "Iluminación mejorada y cabello con XGen"
        }
      ],
      "photoIndex": true,
      "tags": [
        "Maya",
        "Modelado 3D",
        "Texturizado"
      ]
    },
    {
      "id": "academico-stranger",
      "group": "academic",
      "title": "Stranger Things",
      "category": "Escena 3D · texturizado",
      "tone": "#66577d",
      "cover": "media/renders-maya/stranger-isometrica.jpg",
      "summary": "Habitación inspirada en Stranger Things, con mapas de color y renders de la escena.",
      "paragraphs": [
        "La ficha reúne los renders originales y una vista interactiva de la geometría. El visor incorpora el color de las texturas UV de la escena."
      ],
      "gallery": [
        {
          "type": "image",
          "src": "media/renders-maya/stranger-isometrica.jpg",
          "caption": "Vista isométrica"
        },
        {
          "type": "image",
          "src": "media/renders-maya/stranger-interior.jpg",
          "caption": "Vista interior"
        }
      ],
      "photoIndex": true,
      "tags": [
        "Maya",
        "Modelado 3D",
        "Texturizado"
      ]
    },
    {
      "id": "academico-among-us",
      "group": "academic",
      "title": "Among Us",
      "category": "Animación 3D · Maya",
      "tone": "#66577d",
      "cover": "media/academicos-extra/among-us-sala-medica.jpg",
      "summary": "Escena de la sala médica realizada para el proyecto universitario Among Us.",
      "paragraphs": [
        "Escena de la sala médica realizada para el proyecto universitario Among Us."
      ],
      "mediaGroups": [
        {
          "title": "Videos",
          "items": [
            {
              "src": "media/academicos-extra/among-us-sala-medica.mp4",
              "poster": "media/academicos-extra/among-us-sala-medica.jpg",
              "caption": "Sala médica · escena de Jael"
            },
            {
              "src": "media/academicos-extra/among-us-empujon.mp4",
              "poster": "media/academicos-extra/among-us-empujon.jpg",
              "caption": "Empujón · playblast"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "Animación 3D",
        "Escena"
      ]
    },
    {
      "id": "academico-paralaje",
      "group": "academic",
      "title": "Paralaje espacial",
      "category": "Motion graphics · 2D",
      "tone": "#66577d",
      "cover": "media/academicos-extra/paralaje-espacial.jpg",
      "summary": "Ejercicio de paralaje con un escenario espacial y planos de profundidad.",
      "paragraphs": [
        "Ejercicio de paralaje con un escenario espacial y planos de profundidad."
      ],
      "mediaGroups": [
        {
          "title": "Videos",
          "items": [
            {
              "src": "media/academicos-extra/paralaje-espacial.mp4",
              "poster": "media/academicos-extra/paralaje-espacial.jpg",
              "caption": "Paralaje espacial"
            }
          ]
        }
      ],
      "tags": [
        "Motion graphics",
        "Paralaje"
      ]
    },
    {
      "id": "academico-animales",
      "group": "academic",
      "title": "Animación de animales y criaturas",
      "category": "Animación 3D · Maya",
      "tone": "#66577d",
      "cover": "media/academicos-extra/dragon-vuelo.jpg",
      "summary": "Prácticas universitarias de movimiento animal y criaturas.",
      "paragraphs": [
        "Prácticas universitarias de movimiento animal y criaturas."
      ],
      "mediaGroups": [
        {
          "title": "Ciclos y vuelo",
          "items": [
            {
              "src": "media/academicos-extra/dragon-volando-playblast.mp4",
              "poster": "media/academicos-extra/dragon-volando-playblast.jpg",
              "caption": "Dragón volando · playblast"
            },
            {
              "src": "media/academicos-extra/dragon-volando.mp4",
              "poster": "media/academicos-extra/dragon-volando.jpg",
              "caption": "Dragón volando · render"
            },
            {
              "src": "media/academicos-extra/perro.mp4",
              "poster": "media/academicos-extra/perro.jpg",
              "caption": "Perrito · animación"
            },
            {
              "src": "media/academicos-extra/dragon-vuelo.mp4",
              "poster": "media/academicos-extra/dragon-vuelo.jpg",
              "caption": "Dragón · emprende el vuelo"
            },
            {
              "src": "media/academicos-extra/caballo-carrera.mp4",
              "poster": "media/academicos-extra/caballo-carrera.jpg",
              "caption": "Caballo · carrera"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "Animación 3D",
        "Ciclos"
      ]
    },
    {
      "id": "academico-bandera",
      "group": "academic",
      "title": "Bandera",
      "category": "Simulación · nCloth",
      "tone": "#66577d",
      "cover": "media/academicos-extra/bandera-ncloth.jpg",
      "summary": "Simulación de bandera en nCloth",
      "paragraphs": [
        "Simulación de bandera en nCloth"
      ],
      "mediaGroups": [
        {
          "title": "Videos",
          "items": [
            {
              "src": "media/academicos-extra/bandera-ncloth.mp4",
              "poster": "media/academicos-extra/bandera-ncloth.jpg",
              "caption": "Simulación de bandera en nCloth"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "3D"
      ]
    },
    {
      "id": "academico-examen-render",
      "group": "academic",
      "title": "Render de personaje",
      "category": "Render · Maya",
      "tone": "#66577d",
      "cover": "media/academicos-extra/examen-render.jpg",
      "summary": "Render de personaje · examen",
      "paragraphs": [
        "Render de personaje · examen"
      ],
      "mediaGroups": [
        {
          "title": "Videos",
          "items": [
            {
              "src": "media/academicos-extra/examen-render.mp4",
              "poster": "media/academicos-extra/examen-render.jpg",
              "caption": "Render de personaje · examen"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "3D"
      ]
    },
    {
      "id": "academico-colorlock",
      "group": "academic",
      "title": "ColorLock",
      "category": "Animación y render 3D",
      "tone": "#66577d",
      "cover": "media/academicos-extra/colorlock.jpg",
      "summary": "ColorLock · animación, render y edición",
      "paragraphs": [
        "ColorLock · animación, render y edición"
      ],
      "mediaGroups": [
        {
          "title": "Videos",
          "items": [
            {
              "src": "media/academicos-extra/colorlock.mp4",
              "poster": "media/academicos-extra/colorlock.jpg",
              "caption": "ColorLock · animación, render y edición"
            }
          ]
        }
      ],
      "tags": [
        "Maya",
        "3D"
      ]
    }
];
