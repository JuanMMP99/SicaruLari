/* ============================================================
   ARTE BORDADO - SISTEMA DE IDIOMAS
   Textos en español e inglés para toda la web
   ============================================================ */

const LANGUAGES = {
  es: {
    // Header / Navegación
    nav: {
      home: "Inicio",
      catalog: "Catálogo",
      gallery: "Galería",
      contact: "Contacto",
      cart: "Cotizar"
    },
    
    // Home / Hero
    home: {
      eyebrow: "Arte textil hecho a mano",
      title: "Bordados que <span>Cuentan Historias</span><br><em>en cada puntada</em>",
      desc: "Blusas y bolsas artesanales bordadas a mano con diseños exclusivos. Flores, geometría, nombres y mensajes especiales. Piezas únicas para quienes aman lo auténtico.",
      btnCatalog: "Ver Catálogo",
      btnOrder: "Hacer un Pedido",
      stats: {
        pieces: "Piezas bordadas",
        rating: "Clientas felices",
        time: "Tiempo de bordado"
      }
    },
    
    // Sección de anticipación (strip)
    anticipationStrip: {
      text: "🪡 <strong>Importante:</strong> Cada pieza es bordada a mano. Para pedidos personalizados, solicita con <strong>mínimo 5 días de anticipación</strong>.",
      wa: "Escríbenos por WhatsApp para cotizar tu diseño"
    },
    
    // Categorías
    categories: {
      title: "Nuestras <span>Colecciones</span>",
      subtitle: "Hechas a mano, puntada por puntada",
      blusas: { name: "Blusas Bordadas", desc: "Florales, geométricas, con nombre" },
      bolsas: { name: "Bolsas Artesanales", desc: "Ecológicas, únicas, con personalidad" },
      personalizados: { name: "Personalizados", desc: "Tu diseño, nombre o mensaje" }
    },
    
    // Beneficios
    benefits: {
      title: "Hecho con <span>Amor y Paciencia</span>",
      subtitle: "Cada puntada lleva tiempo, dedicación y cariño",
      items: [
        { icon: "🪡", title: "100% Bordado a Mano", desc: "Ninguna máquina industrial. Solo aguja, hilo y manos que saben bordar." },
        { icon: "🎨", title: "Diseños Exclusivos", desc: "Florales, geométricos, nombres: cada pieza es única y pensada para ti." },
        { icon: "🌿", title: "Telas Naturales", desc: "Algodón, lino y manta. Cómodas, transpirables y suaves con tu piel." },
        { icon: "📦", title: "Empaque Cuidado", desc: "Tu pieza llega en una bolsa de tela reutilizable con esencia artesanal." }
      ]
    },
    
    // CTA Final
    cta: {
      title: "¿Quieres una pieza única? 🪡",
      desc: "Escríbenos por WhatsApp, cuéntanos tu idea y la bordamos especialmente para ti. Blusas, bolsas o lo que imagines.",
      btnCatalog: "Ver Catálogo",
      btnWhatsapp: "WhatsApp"
    },
    
    // Footer
    footer: {
      about: "Blusas, bolsas y bordados a mano. Hecho en Oaxaca con amor y paciencia.",
      menu: "Menú",
      contact: "Contacto",
      rights: "© {year} Arte Bordado · Hecho a mano con 🪡"
    },
    
    // Welcome Modal
    welcomeModal: {
      title: "Bienvenid@ a <span>Arte Bordado</span>",
      desc: "Blusas, bolsas y bordados personalizados. Cada pieza es única, hecha a mano puntada por puntada.",
      anticipation: "⏰ <span>Anticipación:</span> Los bordados personalizados requieren <strong>mínimo 5 días</strong> de anticipación.",
      btn: "¡Entendido, quiero ver!"
    },
    
    // Página de Catálogo
    catalog: {
      hero: {
        eyebrow: "Puntada a puntada",
        title: "Nuestro <span>Catálogo</span>",
        desc: "Blusas, bolsas y accesorios bordados a mano. Cada pieza es única. ¿No encuentras lo que buscas? Lo bordamos para ti."
      },
      filters: {
        all: "✨ Todos",
        blusas: "👚 Blusas",
        bolsas: "👜 Bolsas",
        personalizados: "🎨 Personalizados"
      },
      searchPlaceholder: "Buscar...",
      noResults: {
        emoji: "😕",
        title: "No encontramos productos",
        desc: "Podemos bordarlo especialmente para ti. ¡Escríbenos!"
      },
      cta: {
        title: "¿Buscas algo personalizado?",
        desc: "Nombres, iniciales, frases o tu propio diseño. Te ayudamos a crearlo.",
        btn: "💬 Cotizar por WhatsApp"
      }
    },
    
    // Página de Galería
    gallery: {
      hero: {
        eyebrow: "Trabajos realizados",
        title: "Nuestra <span>Galería</span>",
        desc: "Cada foto es una pieza real, bordada a mano con paciencia y amor. Encuentra inspiración para tu próximo diseño."
      },
      filters: {
        all: "✨ Todos",
        blusas: "👚 Blusas",
        bolsas: "👜 Bolsas",
        personalizados: "🎨 Personalizados"
      },
      cta: {
        title: "¿Te gustó alguna pieza? 🪡",
        desc: "Podemos bordar un diseño similar o crear algo completamente nuevo para ti.",
        btn: "💬 Cotizar mi pieza"
      }
    },
    
    // Página de Contacto
    contact: {
      hero: {
        eyebrow: "Estamos para ti",
        title: "Cuéntanos tu <span>Idea</span>",
        desc: "¿Tienes un diseño en mente? ¿Quieres personalizar una blusa o bolsa? Escríbenos por WhatsApp, respondemos en minutos."
      },
      sectionTitle: "Hablemos de <span>tu bordado</span>",
      sectionSub: "Compromiso, calidad y atención personalizada",
      card: {
        title: "📞 Contáctanos",
        whatsapp: "WhatsApp",
        whatsappDesc: "Respuesta en minutos",
        email: "Correo",
        location: "Ubicación",
        locationValue: "Oaxaca, México · Envíos a toda la república",
        schedule: "Horario",
        scheduleValue: "Lun–Sáb: 9am – 7pm"
      },
      leadTimes: {
        title: "🪡 Tiempos de bordado",
        catalog: "Blusas / bolsas de catálogo: 3–4 días",
        custom: "Diseños personalizados: 5–7 días",
        name: "Bordados con nombre o inicial: 4 días",
        bulk: "Pedidos grandes (5+ piezas): cotizar"
      },
      waCard: {
        title: "¿Listo para bordar?",
        desc: "Cuéntanos qué tienes en mente: color, diseño, tipo de prenda. Te asesoramos sin compromiso.",
        btn: "Abrir WhatsApp →"
      },
      quickMessages: {
        title: "💡 Mensajes rápidos",
        flower: "🌸 Blusa con flores",
        name: "👜 Bolsa con mi nombre",
        design: "🎨 Mi propio diseño"
      },
      socialTitle: "Síguenos en <span>Redes</span>"
    },
    
    // Modal de producto
    productModal: {
      includes: "Incluye",
      askBtn: "💬 Preguntar",
      quoteBtn: "🛒 Cotizar",
      anticipation: "⏰ Anticipa: {days}"
    },
    
    // Carrito / Cotizador
    cart: {
      title: "🛒 Mi Cotizador",
      empty: "Tu cotizador está vacío. Agrega piezas para cotizar.",
      total: "Total estimado",
      sendBtn: "💬 Enviar por WhatsApp",
      remove: "quitar"
    },
    
    // WhatsApp flotante
    waFab: {
      tooltip: "¡Cotiza tu bordado!"
    }
  },
  
  en: {
    nav: {
      home: "Home",
      catalog: "Catalog",
      gallery: "Gallery",
      contact: "Contact",
      cart: "Quote"
    },
    home: {
      eyebrow: "Handmade textile art",
      title: "Embroideries that <span>Tell Stories</span><br><em>in every stitch</em>",
      desc: "Hand-embroidered artisan blouses and bags with exclusive designs. Flowers, geometry, names and special messages. Unique pieces for those who love authenticity.",
      btnCatalog: "View Catalog",
      btnOrder: "Place Order",
      stats: {
        pieces: "Embroidered pieces",
        rating: "Happy customers",
        time: "Embroidery time"
      }
    },
    anticipationStrip: {
      text: "🪡 <strong>Important:</strong> Each piece is hand-embroidered. For custom orders, please request at least <strong>5 days in advance</strong>.",
      wa: "WhatsApp us to quote your design"
    },
    categories: {
      title: "Our <span>Collections</span>",
      subtitle: "Handmade, stitch by stitch",
      blusas: { name: "Embroidered Blouses", desc: "Floral, geometric, with name" },
      bolsas: { name: "Artisan Bags", desc: "Eco-friendly, unique, full of personality" },
      personalizados: { name: "Custom", desc: "Your design, name or message" }
    },
    benefits: {
      title: "Made with <span>Love & Patience</span>",
      subtitle: "Every stitch takes time, dedication and care",
      items: [
        { icon: "🪡", title: "100% Hand Embroidered", desc: "No industrial machines. Just needle, thread and skilled hands." },
        { icon: "🎨", title: "Exclusive Designs", desc: "Floral, geometric, names: each piece is unique and made for you." },
        { icon: "🌿", title: "Natural Fabrics", desc: "Cotton, linen and muslin. Comfortable, breathable and soft on your skin." },
        { icon: "📦", title: "Careful Packaging", desc: "Your piece arrives in a reusable fabric bag with artisan essence." }
      ]
    },
    cta: {
      title: "Want a unique piece? 🪡",
      desc: "Write us on WhatsApp, tell us your idea and we'll embroider it especially for you. Blouses, bags or whatever you imagine.",
      btnCatalog: "View Catalog",
      btnWhatsapp: "WhatsApp"
    },
    footer: {
      about: "Blouses, bags and hand embroidery. Made in Oaxaca with love and patience.",
      menu: "Menu",
      contact: "Contact",
      rights: "© {year} Arte Bordado · Handmade with 🪡"
    },
    welcomeModal: {
      title: "Welcome to <span>Arte Bordado</span>",
      desc: "Blouses, bags and custom embroidery. Each piece is unique, handcrafted stitch by stitch.",
      anticipation: "⏰ <span>Lead time:</span> Custom embroidery requires at least <strong>5 days notice</strong>.",
      btn: "Got it, let's see!"
    },
    catalog: {
      hero: {
        eyebrow: "Stitch by stitch",
        title: "Our <span>Catalog</span>",
        desc: "Hand-embroidered blouses, bags and accessories. Each piece is unique. Can't find what you're looking for? We'll embroider it for you."
      },
      filters: {
        all: "✨ All",
        blusas: "👚 Blouses",
        bolsas: "👜 Bags",
        personalizados: "🎨 Custom"
      },
      searchPlaceholder: "Search...",
      noResults: {
        emoji: "😕",
        title: "No products found",
        desc: "We can embroider it especially for you. Contact us!"
      },
      cta: {
        title: "Looking for something custom?",
        desc: "Names, initials, phrases or your own design. We'll help you create it.",
        btn: "💬 Quote on WhatsApp"
      }
    },
    gallery: {
      hero: {
        eyebrow: "Real work",
        title: "Our <span>Gallery</span>",
        desc: "Every photo is a real piece, hand-embroidered with patience and love. Find inspiration for your next design."
      },
      filters: {
        all: "✨ All",
        blusas: "👚 Blouses",
        bolsas: "👜 Bags",
        personalizados: "🎨 Custom"
      },
      cta: {
        title: "Did you like a piece? 🪡",
        desc: "We can embroider a similar design or create something completely new for you.",
        btn: "💬 Quote my piece"
      }
    },
    contact: {
      hero: {
        eyebrow: "We're here for you",
        title: "Tell us your <span>Idea</span>",
        desc: "Have a design in mind? Want to customize a blouse or bag? Write us on WhatsApp, we reply in minutes."
      },
      sectionTitle: "Let's talk about <span>your embroidery</span>",
      sectionSub: "Commitment, quality and personalized attention",
      card: {
        title: "📞 Contact Us",
        whatsapp: "WhatsApp",
        whatsappDesc: "Reply in minutes",
        email: "Email",
        location: "Location",
        locationValue: "Oaxaca, Mexico · Shipping nationwide",
        schedule: "Schedule",
        scheduleValue: "Mon–Sat: 9am – 7pm"
      },
      leadTimes: {
        title: "🪡 Embroidery times",
        catalog: "Catalog blouses/bags: 3–4 days",
        custom: "Custom designs: 5–7 days",
        name: "Name or initial embroidery: 4 days",
        bulk: "Large orders (5+ pieces): quote"
      },
      waCard: {
        title: "Ready to embroider?",
        desc: "Tell us what you have in mind: color, design, type of garment. We'll advise you with no obligation.",
        btn: "Open WhatsApp →"
      },
      quickMessages: {
        title: "💡 Quick messages",
        flower: "🌸 Flower blouse",
        name: "👜 Bag with my name",
        design: "🎨 My own design"
      },
      socialTitle: "Follow us on <span>Social Media</span>"
    },
    productModal: {
      includes: "Includes",
      askBtn: "💬 Ask",
      quoteBtn: "🛒 Quote",
      anticipation: "⏰ Lead time: {days}"
    },
    cart: {
      title: "🛒 My Quote",
      empty: "Your quote is empty. Add pieces to get a quote.",
      total: "Estimated total",
      sendBtn: "💬 Send via WhatsApp",
      remove: "remove"
    },
    waFab: {
      tooltip: "Quote your embroidery!"
    }
  }
};

// Idioma actual (por defecto español)
let currentLang = localStorage.getItem("artebordado_lang") || "es";

function setLanguage(lang) {
  if (LANGUAGES[lang]) {
    currentLang = lang;
    localStorage.setItem("artebordado_lang", lang);
    updatePageTexts();
  }
}

function getText(path) {
  const keys = path.split(".");
  let value = LANGUAGES[currentLang];
  for (let key of keys) {
    if (value === undefined) return path;
    value = value[key];
  }
  return value || path;
}

function updatePageTexts() {
  // Disparar evento para que cada componente se actualice
  document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang: currentLang } }));
}

// Exponer funciones globalmente
window.LANGUAGES = LANGUAGES;
window.currentLang = currentLang;
window.setLanguage = setLanguage;
window.getText = getText;
window.updatePageTexts = updatePageTexts;