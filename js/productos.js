/* ============================================================
   ARTE BORDADO — productos.js
   Base de datos de blusas, bolsas y bordados personalizados
   ============================================================ */

const AB_PRODUCTOS = [

  // ── BLUSAS BORDADAS ─────────────────────────────────────
  {
    id: "BL-001",
    categoria: "blusas",
    nombre: "Blusa Manta con Bordado Floral",
    descripcion: "Blusa de manta 100% algodón con bordado floral a mano en tonos terracota y verde olivo. Fresca, artesanal y única.",
    descripcionLarga: "Confeccionada en manta ligera, ideal para climas cálidos. El bordado floral cubre el escote y hombros. Cada hoja y pétalo va cosido a mano con hilo de algodón. Disponible en tallas XS a XL. El color de base puede ser crudo o blanco.",
    precio: 580,
    unidad: "pieza",
    disponible: true,
    anticipacion: "3 días",
    fotos: ["img/blusas/blusa-inicial-1.jpg", "img/blusas/blusa-inicial-2.jpg"],
    incluye: ["Blusa de manta", "Bordado floral a mano", "Cuidados y recomendaciones"],
    tags: ["floral", "manta", "artesanal", "mujer"]
  },
  {
    id: "BL-002",
    categoria: "blusas",
    nombre: "Blusa Algodón con Bordado Geométrico",
    descripcion: "Blusa de algodón orgánico con diseño geométrico bordado en tonos neutros. Elegancia sencilla y moderna.",
    descripcionLarga: "Línea minimalista con bordado de figuras geométricas (triángulos y líneas) en hilo negro y arena. Ideal para looks casual o de oficina. Tela suave y transpirable. Tallas S a XL.",
    precio: 520,
    unidad: "pieza",
    disponible: true,
    anticipacion: "3 días",
    fotos: ["img/blusas/blusa-geo-1.jpg", "img/blusas/blusa-geo-2.jpg"],
    incluye: ["Blusa algodón", "Bordado geométrico", "Tarjeta de cuidados"],
    tags: ["geométrico", "algodón", "moderno", "mujer"]
  },
  {
    id: "BL-003",
    categoria: "blusas",
    nombre: "Blusa Lino con Bordado de Inicial",
    descripcion: "Blusa de lino natural con tu inicial bordada a mano en el pecho. Personalizada, delicada y atemporal.",
    descripcionLarga: "Bordamos la inicial que elijas (mayúscula o minúscula, estilo script o serif) con hilo de algodón en color a elección. La blusa es de lino puro, fresca y elegante. Ideal para regalar o consentirte. Incluye inicial bordada en el pecho izquierdo.",
    precio: 620,
    unidad: "pieza",
    disponible: true,
    anticipacion: "4 días",
    fotos: ["img/blusas/blusa-inicial-1.jpg", "img/blusas/blusa-inicial-2.jpg"],
    incluye: ["Blusa de lino", "Inicial bordada a mano", "Caja de regalo de tela"],
    tags: ["personalizado", "inicial", "lino", "regalo"]
  },

  // ── BOLSAS ARTESANALES ──────────────────────────────────
  {
    id: "BO-001",
    categoria: "bolsas",
    nombre: "Bolsa Tote Bordada · Flores Silvestres",
    descripcion: "Bolsa tote de algodón grueso con bordado floral silvestre. Resistente, lavable y ecológica.",
    descripcionLarga: "Tote size (38x42cm) con asas largas. El bordado cubre un diseño de flores silvestres en la parte frontal. Hecho a mano en Oaxaca. Ideal para mandado, libros o para llevar tu esencia artesanal a donde vayas.",
    precio: 320,
    unidad: "pieza",
    disponible: true,
    anticipacion: "3 días",
    fotos: ["img/bolsas/bolsa-mensaje-1.jpg", "img/bolsas/bolsa-mensaje-2.jpg"],
    incluye: ["Bolsa tote algodón", "Bordado floral", "Bolsa de tela protectora"],
    tags: ["tote", "floral", "ecológica", "artesanal"]
  },
  {
    id: "BO-002",
    categoria: "bolsas",
    nombre: "Bolsa Crossbody · Bordado Zapoteca",
    descripcion: "Bolsa bandolera de manta con bordado inspirado en grecas zapotecas. Única, colorida y con historia.",
    descripcionLarga: "Pequeña bolsa crossbody (22x18cm) forrada en popelina. El bordado reproduce un diseño de grecas zapotecas tradicionales adaptado a colores modernos (terracota, arena y negro). Cierre magnético, ajustable. Hecha 100% a mano.",
    precio: 450,
    unidad: "pieza",
    disponible: true,
    anticipacion: "4 días",
    fotos: ["img/bolsas/bolsa-mensaje-1.jpg", "img/bolsas/bolsa-mensaje-2.jpg"],
    incluye: ["Bolsa bandolera", "Bordado zapoteco", "Forro interior"],
    tags: ["zapoteca", "crossbody", "cultural", "única"]
  },
  {
    id: "BO-003",
    categoria: "bolsas",
    nombre: "Bolsa Ecológica con Mensaje",
    descripcion: "Bolsa de yute o algodón reciclado con la palabra bordada que elijas: Amor, Paz, Suerte o tu nombre.",
    descripcionLarga: "Elige la palabra o nombre corto (máx. 8 letras) y lo bordamos a mano con hilo de algodón grueso. Medidas 35x40cm. Materiales reciclados y sostenibles. Cada bolsa es un mensaje que llevas contigo.",
    precio: 280,
    unidad: "pieza",
    disponible: true,
    anticipacion: "3 días",
    fotos: ["img/bolsas/bolsa-mensaje-1.jpg", "img/bolsas/bolsa-mensaje-2.jpg"],
    incluye: ["Bolsa ecológica", "Mensaje bordado", "Cuidados"],
    tags: ["mensaje", "personalizado", "ecológica", "yute"]
  },

  // ── BORDADOS PERSONALIZADOS ─────────────────────────────
  {
    id: "PERS-001",
    categoria: "personalizados",
    nombre: "Bordado de Nombre en Prenda (Tú traes la prenda)",
    descripcion: "¿Ya tienes la blusa o bolsa? Nosotros bordamos el nombre o frase que quieras. Tú nos envías o entregas la prenda.",
    descripcionLarga: "Servicio de bordado personalizado en tus propias prendas (blusas, camisas, playeras, bolsas, delantales). Elegimos juntos el lugar, tamaño, tipo de letra y colores. Precio por nombre (máx 12 letras). Bordamos a mano con hilo de algodón de alta calidad.",
    precio: 180,
    unidad: "nombre",
    disponible: true,
    anticipacion: "5 días",
    fotos: ["img/personalizados/nombre-prenda-1.jpg", "img/personalizados/nombre-prenda-2.jpg"],
    incluye: ["Bordado de nombre/frase", "Consulta de ubicación", "Tu prenda + bordado"],
    tags: ["nombre", "personalizado", "sobre tu prenda"]
  },
  {
    id: "PERS-002",
    categoria: "personalizados",
    nombre: "Diseño Exclusivo (Flor / Animal / Ilustración)",
    descripcion: "¿Tienes un diseño propio? Te lo bordamos sobre blusa, bolsa o pañuelo. Ilustraciones, logos, mascotas, lo que imagines.",
    descripcionLarga: "Subes tu diseño o nos envías una referencia (flor, animal, ilustración geométrica, logo) y lo convertimos en bordado a mano. Elegimos la prenda base o usas la tuya. Precio base para un diseño de hasta 10cm en su parte más ancha. Tiempo de producción: 6 días.",
    precio: 350,
    unidad: "diseño",
    disponible: true,
    anticipacion: "6 días",
    fotos: ["img/personalizados/diseno-flor.jpg", "img/personalizados/diseno-mascota.jpg"],
    incluye: ["Diseño bordado", "Asesoría de colores", "Prenda base (si aplica)"],
    tags: ["ilustración", "personalizado", "único", "diseño propio"]
  },
  {
    id: "PERS-003",
    categoria: "personalizados",
    nombre: "Set Familiar · Iniciales bordadas",
    descripcion: "Pack de 3 piezas (blusas o bolsas) con las iniciales de cada miembro de la familia. Ideal para regalo.",
    descripcionLarga: "Elige 3 prendas (blusas adulto, infantil o bolsas) y bordamos la inicial de cada persona en el mismo estilo. Las prendas pueden ser las nuestras o las tuyas. Incluye un mensaje bordado pequeño (opcional). Perfecto para mamá, papá e hija/o o para hermanas.",
    precio: 850,
    unidad: "set 3 piezas",
    disponible: true,
    anticipacion: "5 días",
    fotos: ["img/personalizados/set-familiar-1.jpg", "img/personalizados/set-familiar-2.jpg"],
    incluye: ["3 iniciales bordadas", "Prendas base (si aplica)", "Tarjeta familiar"],
    tags: ["familiar", "iniciales", "set", "regalo"]
  }
];

function getProductoById(id) { return AB_PRODUCTOS.find(p => p.id === id) || null; }
function getProductosByCategoria(cat) {
  if(cat === 'todos') return AB_PRODUCTOS;
  return AB_PRODUCTOS.filter(p => p.categoria === cat);
}