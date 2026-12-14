// Datos de Enraízate. Para agregar una propiedad: copiar un bloque de "propiedades",
// cambiar los textos, poner sus fotos en propiedades/<slug>/img/ y ejecutar: node build.js
// Las secciones "lote.plano", "tour" y "entorno" son opcionales: si se borran, no aparecen.

exports.marca = {
  telefono: '+56978998095',
  telefonoVisible: '+56 9 7899 8095',
  contacto: ['Diego Garafulic Z.', 'María Ignacia Guzmán M.'],
  grupo: 'Parte de Las Olas Group · Servicios Financieros e Inmobiliarios',
  // Fotos que van pasando en la portada. Agregar aquí Pichilemu, Matanzas, etc.
  // (archivo en assets/playas/, formato horizontal, al menos 2000 px de ancho)
  zonas: {
    'Litoral norte': ['Maitencillo', 'Cachagua', 'Zapallar', 'Papudo', 'Quirilluca', 'Puchuncaví', 'Concón', 'Reñaca', 'Viña del Mar'],
    'Litoral central': ['Algarrobo', 'Tunquén', 'El Quisco', 'Santo Domingo'],
    'Costa de O’Higgins': ['Pichilemu', 'Punta de Lobos', 'Matanzas', 'Puertecillo', 'Navidad'],
    'Santiago': ['Vitacura', 'Las Condes', 'Lo Barnechea', 'La Reina', 'Providencia', 'Ñuñoa', 'Chicureo'],
    'Sur y lagos': ['Lago Rapel', 'Lago Ranco', 'Pucón', 'Villarrica', 'Puerto Varas', 'Frutillar'],
  },
  playas: [
    { img: 'maitencillo-1.jpg', lugar: 'Maitencillo', alt: 'Vista al mar y al bosque en Maitencillo' },
    { img: 'pichilemu-1.jpg', lugar: 'Punta de Lobos, Pichilemu', pos: '30% 50%', alt: 'Los morros de Punta de Lobos y el mar, en Pichilemu', credito: 'Sergiowehinger, CC BY-SA 3.0', fuente: 'https://commons.wikimedia.org/wiki/File:Punta_de_Lobos,_panor%C3%A1mica.jpg' },
    { img: 'foto-05.jpg', lugar: 'Puertecillo', pos: '50% 68%', alt: 'Bahía de arena y mar vista entre los árboles' },
    { img: 'foto-04.jpg', lugar: 'Pichilemu', pos: '40% 70%', alt: 'Roqueríos y mar azul con olas' },
    { img: 'foto-09.jpg', lugar: 'Matanzas', pos: '50% 62%', alt: 'Playa de arena oscura, dunas y mar' },
    { img: 'foto-01.jpg', lugar: 'Pichilemu', pos: '50% 55%', alt: 'Flores amarillas frente al mar' },
    { img: 'foto-12.jpg', lugar: 'Pichilemu', pos: '50% 96%', soloAncho: true, alt: 'Loica de pecho rojo sobre un poste frente al mar' },
    { img: 'foto-08.jpg', lugar: 'Las Brisas de Santo Domingo', pos: '50% 62%', alt: 'Laguna turquesa junto al mar' },
  ],
};

exports.propiedades = [
  {
    slug: 'sitio-81-las-brisas',
    tipo: 'Terreno',
    operacion: 'En venta',
    lugar: 'Maitencillo',
    nombre: 'Sitio N.º 81, Las Brisas de Maitencillo',
    titulo: 'Se vende sitio N.º 81<br>en Las Brisas de Maitencillo',
    resumen: '804 m² en el sector alto del condominio. Ideal para primera o segunda vivienda.',
    precio: '2.800 UF',
    superficie: '804 m²',
    portada: { img: '9.jpg', alt: 'Calle del condominio bajando hacia el bosque de pinos y el mar al atardecer' },
    tarjeta: '10.jpg',
    datos: [
      ['804 m²', 'Superficie del sitio'],
      ['10 min', 'A la playa'],
      ['1 h 30', 'Aprox. desde Vitacura, puerta a puerta'],
      ['24/7', 'Seguridad y acceso controlado'],
    ],
    lote: {
      menu: 'El sitio',
      titulo: 'Sitio N.º 81, en el sector alto',
      texto: '804 m² al final de la calle, junto a la rotonda de retorno.',
      fotos: [
        ['10.jpg', 'Sitio N.º 81 con flores silvestres', 'Sitio N.º 81'],
        ['17.jpg', 'Sitio N.º 81 con flores amarillas y árboles', 'Sitio N.º 81'],
        ['13.jpg', 'Calle del sitio con vista al atardecer', 'Calle del sitio'],
      ],
      plano: {
        img: 'mapa.webp', ancho: 3304, alto: 1923,
        x: 92.7, y: 70.9, // posición del lote en el plano, en %
        etiqueta: 'Sitio N.º 81',
        alt: 'Plano del loteo con el sitio N.º 81 marcado en el extremo del sector alto',
        altZoom: 'Acercamiento del plano: el sitio N.º 81 frente a la rotonda, junto al lote 80',
        nota: 'Plano del loteo, tomado del tour oficial del condominio.',
      },
    },
    entorno: {
      menu: 'Condominio',
      titulo: 'Un condominio de alto estándar, en plena naturaleza',
      texto: 'Condominio con urbanización de alto estándar, seguridad 24/7, amplias áreas verdes y un excelente entorno natural y familiar.',
      img: '12.jpg', alt: 'Vista al mar y al bosque desde el sector alto del condominio',
      lista: [
        'Acceso controlado y seguridad 24/7',
        'Agua potable ESVAL',
        'Electricidad y fibra óptica subterráneas',
        'Calles interiores asfaltadas',
        'Aproximadamente 6.000 m² de áreas verdes',
        'Juegos infantiles y cancha de futbolito',
        'Baja densidad residencial',
      ],
    },
    ubicacion: {
      titulo: 'Excelente ubicación y conectividad',
      img: '2.webp', alt: 'Vista aérea del loteo Las Brisas con Maitencillo, Cachagua y Zapallar al fondo',
      tiempos: [
        ['10 min', 'A la playa'],
        ['&lt; 10 min', 'Al Colegio Pioneros, Jumbo, ferreterías, cafeterías, restaurantes, comercio y servicios'],
        ['1 h 30', 'Aproximadamente, puerta a puerta desde Vitacura'],
        ['Directo', 'Nuevo acceso al bypass de Nogales'],
      ],
      texto: 'Una muy buena alternativa para vivir en la playa durante todo el año, combinando naturaleza, tranquilidad y cercanía a todos los servicios.',
    },
    tour: {
      titulo: 'Recorre el condominio',
      url: 'https://brisasdemaitencillo.condorkam.cl/',
      img: '1.webp', alt: 'Imagen aérea del tour virtual del condominio',
      texto: 'Tour oficial del condominio · brisasdemaitencillo.condorkam.cl',
    },
    galeria: {
      titulo: 'El sitio y el condominio en imágenes',
      fotos: [
        ['10.jpg', 'Sitio N.º 81 con flores silvestres', 'Sitio N.º 81'],
        ['17.jpg', 'Sitio N.º 81 con flores amarillas y árboles', 'Sitio N.º 81'],
        ['15.jpg', 'Sitio N.º 81 junto a la casa vecina', 'Sitio N.º 81'],
        ['13.jpg', 'Calle del sitio con vista al atardecer', 'Calle del sitio'],
        ['16.jpg', 'Calle del sitio en el sector alto', 'Calle del sitio'],
        ['9.jpg', 'Calle del condominio con vista al mar al atardecer', 'Vista al mar'],
        ['12.jpg', 'Vista al mar y al bosque desde el sector alto', 'Vista al mar'],
        ['11.jpg', 'Calle asfaltada bajando hacia el mar', 'Calle con vista al mar'],
        ['4.jpg', 'Jardines y calle interior del condominio', 'Áreas verdes'],
        ['3.jpg', 'Cancha de futbolito', 'Cancha de futbolito'],
        ['6.jpg', 'Juegos infantiles', 'Juegos infantiles'],
        ['8.jpg', 'Cancha de futbolito y juegos', 'Cancha de futbolito'],
        ['14.jpg', 'Casa del condominio entre jardines', 'Casa del condominio'],
        ['5.jpg', 'Cancha de futbolito con arco', 'Cancha de futbolito'],
        ['7.jpg', 'Sendero junto a la cancha', 'Sendero y cancha'],
        ['2.webp', 'Vista aérea del loteo', 'Vista aérea'],
        ['1.webp', 'Vista aérea del loteo hacia el mar', 'Vista aérea'],
      ],
    },
  },
];
