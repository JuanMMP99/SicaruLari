/* ============================================================
   ARTE BORDADO - MODAL DE PRODUCTO
   ============================================================ */

const ProductModal = (() => {
  let currentProduct = null;
  
  function build() {
    const overlay = document.createElement("div");
    overlay.id = "product-overlay";
    overlay.className = "product-overlay";
    overlay.innerHTML = `
      <div class="product-modal">
        <div class="modal-gallery">
          <div class="modal-main-img">
            <img id="modal-main-img" src="">
          </div>
          <div class="modal-thumbnails" id="modal-thumbs"></div>
        </div>
        <div class="modal-info">
          <button class="modal-close-btn" aria-label="Cerrar">✕</button>
          <span class="tag tag-terracota modal-cat-badge" id="modal-cat"></span>
          <h2 class="modal-title" id="modal-title"></h2>
          <div class="modal-price-row">
            <span class="modal-price" id="modal-price"></span>
            <span class="modal-unit" id="modal-unit"></span>
          </div>
          <span class="modal-anticipacion" id="modal-anticipacion"></span>
          <p class="modal-desc" id="modal-desc"></p>
          <div class="modal-incluye" id="modal-incluye-wrap">
            <h4 data-i18n="productModal.includes">Incluye</h4>
            <ul id="modal-incluye-list"></ul>
          </div>
          <div class="modal-actions">
            <button class="btn btn-outline" id="modal-wa-btn" data-i18n="productModal.askBtn">💬 Preguntar</button>
            <button class="btn btn-terracota" id="modal-cart-btn" data-i18n="productModal.quoteBtn">🛒 Cotizar</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    
    document.querySelector(".modal-close-btn").addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if(e.target === overlay) close(); });
    document.addEventListener("keydown", (e) => { if(e.key === "Escape" && overlay.classList.contains("active")) close(); });
  }
  
  function open(productoId) {
    const p = getProductoById(productoId);
    if(!p) return;
    currentProduct = p;
    
    document.getElementById("modal-cat").textContent = categoriaNombre(p.categoria);
    document.getElementById("modal-title").textContent = p.nombre;
    document.getElementById("modal-price").textContent = p.precioTexto || `$${p.precio}`;
    document.getElementById("modal-unit").textContent = `MXN / ${p.unidad}`;
    document.getElementById("modal-anticipacion").textContent = `⏰ Anticipa: ${p.anticipacion}`;
    document.getElementById("modal-desc").textContent = p.descripcionLarga || p.descripcion;
    
    const ul = document.getElementById("modal-incluye-list");
    ul.innerHTML = (p.incluye || []).map(i => `<li>${i}</li>`).join("");
    
    const mainImg = document.getElementById("modal-main-img");
    mainImg.src = p.fotos[0];
    mainImg.alt = p.nombre;
    
    const thumbs = document.getElementById("modal-thumbs");
    thumbs.innerHTML = p.fotos.map((src, i) => `
      <div class="modal-thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
        <img src="${src}" alt="${p.nombre}">
      </div>
    `).join("");
    
    thumbs.querySelectorAll(".modal-thumb").forEach(t => {
      t.addEventListener("click", function() {
        const idx = parseInt(this.dataset.idx);
        mainImg.src = p.fotos[idx];
        thumbs.querySelectorAll(".modal-thumb").forEach(x => x.classList.remove("active"));
        this.classList.add("active");
      });
    });
    
    document.getElementById("modal-wa-btn").onclick = () => {
      window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=Me%20interesa%20*${p.nombre}*%20($${p.precio})`, "_blank");
    };
    
    document.getElementById("modal-cart-btn").onclick = () => {
      Cart.add({
        id: p.id,
        name: p.nombre,
        price: p.precio,
        img: p.fotos[0],
        cat: categoriaNombre(p.categoria)
      });
      close();
    };
    
    document.getElementById("product-overlay").classList.add("active");
    document.body.style.overflow = "hidden";
  }
  
  function close() {
    document.getElementById("product-overlay").classList.remove("active");
    document.body.style.overflow = "";
  }
  
  return { build, open };
})();

window.ProductModal = ProductModal;