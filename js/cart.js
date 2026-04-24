/* ============================================================
   ARTE BORDADO - CARRITO / COTIZADOR
   ============================================================ */

const Cart = (() => {
  let items = [];
  
  function total() {
    return items.reduce((s, i) => s + i.price, 0);
  }
  
  function updateCounter() {
    const c = document.getElementById("cart-counter");
    if(!c) return;
    c.textContent = items.length;
    c.classList.toggle("visible", items.length > 0);
  }
  
  function renderItems() {
    const list = document.getElementById("cart-items-list");
    const empty = document.getElementById("cart-empty");
    const totalEl = document.getElementById("cart-total-val");
    
    if(!items.length) {
      if(list) list.innerHTML = "";
      if(empty) empty.style.display = "flex";
      if(totalEl) totalEl.textContent = "$0";
      return;
    }
    if(empty) empty.style.display = "none";
    
    list.innerHTML = items.map((item, idx) => `
      <div class="cart-item">
        <div class="cart-item-img">
          ${item.img ? `<img src="${item.img}" alt="${item.name}">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">🪡</div>`}
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.cat}</p>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">$${item.price}</span>
          <button class="cart-remove-btn" onclick="Cart.remove(${idx})" data-i18n="cart.remove">quitar</button>
        </div>
      </div>
    `).join("");
    
    if(totalEl) totalEl.textContent = `$${total()}`;
  }
  
  function add(item) {
    items.push(item);
    updateCounter();
    renderItems();
    open();
  }
  
  function remove(idx) {
    items.splice(idx, 1);
    updateCounter();
    renderItems();
  }
  
  function open() {
    document.getElementById("cart-panel")?.classList.add("open");
    document.getElementById("cart-bg-overlay")?.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  
  function close() {
    document.getElementById("cart-panel")?.classList.remove("open");
    document.getElementById("cart-bg-overlay")?.classList.remove("active");
    document.body.style.overflow = "";
  }
  
  function getQuoteText() {
    if(!items.length) return "";
    const list = items.map(i => `• ${i.name} — $${i.price} MXN`).join("\n");
    return `¡Hola! Me gustaría cotizar estas piezas bordadas 🪡:\n\n${list}\n\nTotal estimado: $${total()} MXN\n\n¿Me pueden dar información sobre disponibilidad y tiempos de bordado?`;
  }
  
  function buildPanel() {
    const panel = document.createElement("div");
    panel.id = "cart-panel";
    panel.className = "cart-panel";
    panel.innerHTML = `
      <div class="cart-header">
        <h2><span>🛒</span> ${getText("cart.title")}</h2>
        <button class="cart-close-btn" id="cart-close-btn" aria-label="Cerrar">✕</button>
      </div>
      <div class="cart-items-list" id="cart-items-list"></div>
      <div class="cart-empty" id="cart-empty">
        <span class="cart-empty-icon">🪡</span>
        <p>${getText("cart.empty")}</p>
      </div>
      <div class="cart-footer">
        <div class="cart-total-row">
          <span>${getText("cart.total")}</span>
          <strong id="cart-total-val">$0</strong>
        </div>
        <button class="btn btn-terracota cart-wa-btn" id="cart-wa-btn">
          💬 ${getText("cart.sendBtn")}
        </button>
      </div>
    `;
    document.body.appendChild(panel);
    
    const bg = document.createElement("div");
    bg.id = "cart-bg-overlay";
    bg.className = "cart-overlay";
    document.body.appendChild(bg);
    
    document.getElementById("cart-close-btn").addEventListener("click", close);
    bg.addEventListener("click", close);
    
    document.getElementById("cart-wa-btn").addEventListener("click", () => {
      const text = getQuoteText();
      if(!text) return;
      window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
    });
    
    document.addEventListener("click", (e) => {
      if(e.target.closest("#cart-open-btn") || e.target.closest("#mobile-cart-btn")) {
        e.preventDefault();
        open();
      }
    });
    
    document.addEventListener("languageChanged", () => {
      const cartTitle = document.querySelector(".cart-header h2");
      if(cartTitle) cartTitle.innerHTML = `<span>🛒</span> ${getText("cart.title")}`;
      const emptyP = document.querySelector("#cart-empty p");
      if(emptyP) emptyP.textContent = getText("cart.empty");
      const totalSpan = document.querySelector(".cart-total-row span");
      if(totalSpan) totalSpan.textContent = getText("cart.total");
      const waBtn = document.querySelector("#cart-wa-btn");
      if(waBtn) waBtn.innerHTML = `💬 ${getText("cart.sendBtn")}`;
      document.querySelectorAll(".cart-remove-btn").forEach(btn => {
        btn.textContent = getText("cart.remove");
      });
    });
  }
  
  return { add, remove, open, close, buildPanel };
})();

window.Cart = Cart;