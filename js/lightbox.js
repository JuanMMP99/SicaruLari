/* ============================================================
   ARTE BORDADO - MAIN (Lógica compartida)
   ============================================================ */

function updateI18nElements() {
  if(!window.getText) return;
  
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if(key) {
      const translatedText = window.getText(key);

      // Lista de elementos que pueden contener HTML
      const tagsThatRenderHtml = ['H1','H2','H3','H4','P','SPAN'];
      const classesThatRenderHtml = ['hero-eyebrow','section-title','hero-desc','modal-title','eyebrow'];

      const renderAsHtml = el.hasAttribute('data-i18n-html') ||
                           tagsThatRenderHtml.includes(el.tagName) ||
                           classesThatRenderHtml.some(cls => el.classList.contains(cls));

      if (renderAsHtml) {
        el.innerHTML = translatedText;
      } else {
        el.textContent = translatedText;
      }
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if(key && window.getText) {
      el.placeholder = window.getText(key);
    }
  });
}


function initPage() {
  initScrollReveal();
  
  if(!window.location.pathname.includes("contacto.html")) {
    renderWelcomeModal();
  }
  
  updateI18nElements();
  
  document.addEventListener("languageChanged", () => {
    updateI18nElements();
    initScrollReveal();
  });
}

function renderProductCard(p) {
  const catName = categoriaNombre(p.categoria);
  const priceDisplay = p.precioTexto || `$${p.precio}`;
  
  return `
    <div class="product-card reveal" onclick="ProductModal.open('${p.id}')">
      <div class="product-card-img">
        <img src="${p.fotos[0]}" alt="${p.nombre}" loading="lazy" onerror="this.parentElement.style.background='var(--sand)';this.style.display='none'">
        <span class="cat-badge">${catName}</span>
      </div>
      <div class="product-card-body">
        <h3>${p.nombre}</h3>
        <p>${p.descripcion}</p>
        <div class="product-card-footer">
          <div class="product-price">
            ${priceDisplay}
            <small>MXN / ${p.unidad}</small>
          </div>
          <button class="add-btn" 
            onclick="event.stopPropagation(); Cart.add({
              id: '${p.id}',
              name: '${p.nombre.replace(/'/g, "\\'")}',
              price: ${p.precio},
              img: '${p.fotos[0]}',
              cat: '${catName}'
            })" aria-label="Agregar al cotizador">+</button>
        </div>
      </div>
    </div>
  `;
}

function categoriaNombre(cat) {
  const map = {
    blusas: "Blusas",
    bolsas: "Bolsas",
    personalizados: "Personalizados"
  };
  return map[cat] || cat;
}

function getProductoById(id) {
  return AB_PRODUCTOS.find(p => p.id === id) || null;
}

function getProductosByCategoria(cat) {
  if(cat === 'todos') return AB_PRODUCTOS;
  return AB_PRODUCTOS.filter(p => p.categoria === cat);
}

window.renderProductCard = renderProductCard;
window.categoriaNombre = categoriaNombre;
window.getProductoById = getProductoById;
window.getProductosByCategoria = getProductosByCategoria;
window.initPage = initPage;

document.addEventListener("DOMContentLoaded", initPage);