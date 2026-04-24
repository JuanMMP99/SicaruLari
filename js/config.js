/* ============================================================
   ARTE BORDADO - CONFIGURACIÓN GLOBAL
   WhatsApp, redes sociales, emails, ubicación, etc.
   ============================================================ */

const CONFIG = {
  // Información de contacto
  WHATSAPP_NUMBER: "521234567890",
  WHATSAPP_MSG_DEFAULT: "Hola! Quiero cotizar un bordado 🪡",
  EMAIL: "hola@artebordado.mx",
  
  // Redes sociales
  INSTAGRAM: "https://instagram.com/artebordado",
  INSTAGRAM_USER: "@artebordado",
  FACEBOOK: "https://facebook.com/artebordado",
  FACEBOOK_USER: "Arte Bordado",
  
  // Ubicación
  LOCATION: "Oaxaca, México",
  SHIPPING_INFO: "Envíos a toda la república",
  
  // Horario
  SCHEDULE: "Lun–Sáb: 9am – 7pm",
  
  // Tiempos de anticipación por categoría
  LEAD_TIMES: {
    blusas: "3 días",
    bolsas: "3 días",
    personalizados: "5 días",
    default: "3-5 días"
  },
  
  // Prefijo para enlaces (si está en subdirectorio, ej: "/artebordado/")
  BASE_URL: "./"
};

// Exportar para uso global (disponible en window)
window.CONFIG = CONFIG;