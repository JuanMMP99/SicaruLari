/* ============================================================
   ARTE BORDADO - COMPONENTES
   Header, Footer, Modal de bienvenida, WhatsApp FAB
   ============================================================ */

// ── HEADER ───────────────────────────────────────────────
function renderHeader(activePage) {
  const pages = [
    { href: (window.CONFIG?.BASE_URL || "./") + "index.html", labelKey: "nav.home", icon: "🏠" },
    { href: (window.CONFIG?.BASE_URL || "./") + "catalogo.html", labelKey: "nav.catalog", icon: "🛍️" },
    { href: (window.CONFIG?.BASE_URL || "./") + "galeria.html", labelKey: "nav.gallery", icon: "📸" },
    { href: (window.CONFIG?.BASE_URL || "./") + "contacto.html", labelKey: "nav.contact", icon: "💬" }
  ];

  function updateHeaderTexts() {
    const navLinksContainer = document.querySelector(".nav-links");
    const mobileMenuContainer = document.querySelector(".mobile-menu");
    if (navLinksContainer && window.getText) {
      navLinksContainer.querySelectorAll("a").forEach((a, i) => {
        if (pages[i]) a.textContent = window.getText(pages[i].labelKey);
      });
    }
    if (mobileMenuContainer && window.getText) {
      mobileMenuContainer.querySelectorAll("a:not(#mobile-cart-btn)").forEach((a, i) => {
        if (pages[i]) a.innerHTML = `<span>${pages[i].icon}</span>${window.getText(pages[i].labelKey)}`;
      });
      const cartBtn = mobileMenuContainer.querySelector("#mobile-cart-btn");
      if (cartBtn && window.getText) cartBtn.innerHTML = `<span>🛒</span>${window.getText("nav.cart")}`;
    }
    const cartTrigger = document.querySelector(".cart-trigger");
    if (cartTrigger && window.getText) {
      const cartSpan = cartTrigger.querySelector(".cart-text");
      if (cartSpan) cartSpan.textContent = window.getText("nav.cart");
    }
  }

  const getTextSafe = (key) => (window.getText ? window.getText(key) : key);
  
  const navLinks = pages.map(p => `<a href="${p.href}" class="${activePage === p.href ? 'active' : ''}" data-i18n="${p.labelKey}">${getTextSafe(p.labelKey)}</a>`).join('');
  const mobileLinks = pages.map(p => `<a href="${p.href}" class="${activePage === p.href ? 'active' : ''}"><span>${p.icon}</span><span data-i18n="${p.labelKey}">${getTextSafe(p.labelKey)}</span></a>`).join('');

  document.getElementById("site-header").innerHTML = `
    <a href="${window.CONFIG?.BASE_URL || "./"}index.html" class="logo">
      <div>Sicarú <span>LARI</span><small>Textiles únicos</small></div>
    </a>
    <nav class="nav-links">${navLinks}</nav>
    <div class="nav-actions">
      <button class="cart-trigger" id="cart-open-btn"><span class="cart-text">${getTextSafe("nav.cart")}</span> <span class="cart-counter" id="cart-counter">0</span></button>
      <button class="lang-btn" id="lang-toggle" aria-label="Cambiar idioma">🌐 ES/EN</button>
    </div>
    <button class="hamburger" id="hamburger-btn"><span></span><span></span><span></span></button>
    <div class="mobile-menu" id="mobile-menu">${mobileLinks}<a href="#" id="mobile-cart-btn"><span>🛒</span>${getTextSafe("nav.cart")}</a></div>
  `;

  const langBtn = document.getElementById("lang-toggle");
  if(langBtn && window.setLanguage) {
    langBtn.addEventListener("click", () => {
      const newLang = window.currentLang === "es" ? "en" : "es";
      window.setLanguage(newLang);
    });
  }

  const ham = document.getElementById("hamburger-btn");
  const menu = document.getElementById("mobile-menu");
  ham?.addEventListener("click", () => {
    ham.classList.toggle("open");
    menu.classList.toggle("open");
  });
  menu?.querySelectorAll("a").forEach(a => {
    if (a.id !== "mobile-cart-btn") a.addEventListener("click", () => {
      ham?.classList.remove("open");
      menu?.classList.remove("open");
    });
  });

  window.addEventListener("scroll", () => {
    document.getElementById("site-header")?.classList.toggle("scrolled", window.scrollY > 40);
  });

  if(window.addEventListener) {
    window.addEventListener("languageChanged", updateHeaderTexts);
  }
}

// ── FOOTER ───────────────────────────────────────────────
function renderFooter() {
  function updateFooterTexts() {
    if(!window.getText) return;
    const aboutP = document.querySelector(".footer-logo p");
    if(aboutP) aboutP.textContent = window.getText("footer.about");
    const menuTitle = document.querySelector(".footer-col:first-of-type h4");
    if(menuTitle) menuTitle.textContent = window.getText("footer.menu");
    const contactTitle = document.querySelector(".footer-col:last-of-type h4");
    if(contactTitle) contactTitle.textContent = window.getText("footer.contact");
    const rightsSpan = document.querySelector(".footer-bottom span");
    if(rightsSpan) rightsSpan.innerHTML = window.getText("footer.rights").replace("{year}", new Date().getFullYear());
  }

  const getTextSafe = (key) => (window.getText ? window.getText(key) : key);
  
  document.getElementById("site-footer").innerHTML = `
    <div class="footer-grid">
      <div class="footer-logo">
        <div class="logo">Arte <span>Bordado</span><small>Textiles únicos</small></div>
        <p data-i18n="footer.about">${getTextSafe("footer.about")}</p>
      </div>
      <div class="footer-col">
        <h4 data-i18n="footer.menu">${getTextSafe("footer.menu")}</h4>
        <ul>
          <li><a href="${window.CONFIG?.BASE_URL || "./"}index.html">${getTextSafe("nav.home")}</a></li>
          <li><a href="${window.CONFIG?.BASE_URL || "./"}catalogo.html">${getTextSafe("nav.catalog")}</a></li>
          <li><a href="${window.CONFIG?.BASE_URL || "./"}galeria.html">${getTextSafe("nav.gallery")}</a></li>
          <li><a href="${window.CONFIG?.BASE_URL || "./"}contacto.html">${getTextSafe("nav.contact")}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4 data-i18n="footer.contact">${getTextSafe("footer.contact")}</h4>
        <ul>
          <li><a href="https://wa.me/${window.CONFIG?.WHATSAPP_NUMBER || "521234567890"}?text=${encodeURIComponent(window.CONFIG?.WHATSAPP_MSG_DEFAULT || "Hola! Quiero cotizar un bordado")}" target="_blank">📱 WhatsApp</a></li>
          <li><a href="mailto:${window.CONFIG?.EMAIL || "hola@artebordado.mx"}">✉️ ${window.CONFIG?.EMAIL || "hola@artebordado.mx"}</a></li>
          <li><a href="${window.CONFIG?.INSTAGRAM || "#"}" target="_blank">📸 ${window.CONFIG?.INSTAGRAM_USER || "@artebordado"}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>${getTextSafe("footer.rights").replace("{year}", new Date().getFullYear())}</span>
    </div>
  `;

  if(window.addEventListener) {
    window.addEventListener("languageChanged", updateFooterTexts);
  }
}

// ── WELCOME MODAL ────────────────────────────────────────
function renderWelcomeModal() {
  if(localStorage.getItem("artebordado_welcome_shown")) return;

  function updateModalTexts() {
    if(!window.getText) return;
    const modal = document.querySelector(".welcome-modal");
    if (!modal) return;
    const title = modal.querySelector("h2");
    if(title) title.innerHTML = window.getText("welcomeModal.title");
    const desc = modal.querySelector("p:first-of-type");
    if(desc) desc.textContent = window.getText("welcomeModal.desc");
    const highlightP = modal.querySelector(".highlight p");
    if(highlightP) highlightP.innerHTML = window.getText("welcomeModal.anticipation");
    const btn = modal.querySelector(".btn");
    if(btn) btn.textContent = window.getText("welcomeModal.btn");
  }

  const getTextSafe = (key) => (window.getText ? window.getText(key) : key);
  
  const overlay = document.createElement("div");
  overlay.id = "welcome-overlay";
  overlay.className = "welcome-overlay";
  overlay.innerHTML = `
    <div class="welcome-modal">
      <div class="modal-icon">🪡</div>
      <h2>${getTextSafe("welcomeModal.title")}</h2>
      <p>${getTextSafe("welcomeModal.desc")}</p>
      <div class="highlight"><p>${getTextSafe("welcomeModal.anticipation")}</p></div>
      <button class="btn btn-terracota" id="welcome-accept-btn">${getTextSafe("welcomeModal.btn")}</button>
    </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById("welcome-accept-btn").addEventListener("click", () => {
    localStorage.setItem("artebordado_welcome_shown", "true");
    overlay.remove();
  });

  if(window.addEventListener) {
    window.addEventListener("languageChanged", updateModalTexts);
  }
}

// ── WHATSAPP FAB ─────────────────────────────────────────
function renderWhatsApp() {
  const phone = window.CONFIG?.WHATSAPP_NUMBER || "521234567890";
  const msg = window.CONFIG?.WHATSAPP_MSG_DEFAULT || "Hola! Quiero cotizar un bordado 🪡";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  
  const fab = document.createElement("a");
  fab.href = url;
  fab.target = "_blank";
  fab.rel = "noopener";
  fab.className = "wa-fab";
  fab.setAttribute("aria-label", "Contactar por WhatsApp");
  fab.innerHTML = `
    <svg viewBox="0 0 24 24" width="28" height="28" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    <span class="wa-tooltip">${window.getText ? window.getText("waFab.tooltip") : "¡Cotiza tu bordado!"}</span>
  `;
  document.body.appendChild(fab);
  
  if(window.addEventListener) {
    window.addEventListener("languageChanged", () => {
      const tooltip = document.querySelector(".wa-fab .wa-tooltip");
      if(tooltip && window.getText) tooltip.textContent = window.getText("waFab.tooltip");
    });
  }
}

// ── SCROLL REVEAL ────────────────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if(!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// Exportar funciones
window.renderHeader = renderHeader;
window.renderFooter = renderFooter;
window.renderWelcomeModal = renderWelcomeModal;
window.renderWhatsApp = renderWhatsApp;
window.initScrollReveal = initScrollReveal;