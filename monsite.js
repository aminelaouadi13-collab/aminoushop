
const products = [
  {
    id: 1,
    name: "Veste en Laine ",
    category: "Vestes & Manteaux",
    desc: "veste chaude et élegante en Laine naturelle.",
    price: 12500,
    badge: "Bestseller",
    sizes: ["XS","S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=480&fit=crop"
  },
  {
    id: 2,
    name: "Chemise ",
    category: "Chemises",
    desc: "Coton 100%, col boutonné, disponible en blanc cassé.",
    price: 4800,
    badge: null,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=480&fit=crop"
  },
  {
    id: 3,
    name: "Pantalon Tailleur Slim",
    category: "Pantalons",
    desc: "Tissu crêpe extensible, coupe slim, taille haute confortable.",
    price: 6200,
    badge: "Nouveau",
    sizes: ["36","38","40","42","44"],
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=480&fit=crop"
  },
  {
    id: 4,
    name: "Pull Cachemire Col Roulé",
    category: "Pulls & Tricots",
    desc: "Pull cachemire disponible pour l'éte.",
    price: 9800,
    badge: null,
    sizes: ["XS","S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=480&fit=crop"
  },
  {
    id: 5,
    name: "Robe ",
    category: "Robes",
    desc: "Tissu haute de qualité, et confortable.",
    price: 7500,
    badge: "Édition limitée",
    sizes: ["36","38","40","42"],
    img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=480&fit=crop"
  },
  {
    id: 6,
    name: "Manteau Long ",
    category: "Vestes & Manteaux",
    desc: "Manteau Long et chaud et stylé.",
    price: 18900,
    badge: "Premium",
    sizes: ["S","M","L","XL"],
    img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=480&fit=crop"
  }
];

// ===== ÉTAT =====
let cart = [];

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCartItems();
});

// ===== AFFICHAGE DES PRODUITS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map(p => `
    <div class="card">
      <div class="card-image">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-category">${p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-price">${p.price.toLocaleString('fr-DZ')} DA</div>

        <div class="size-label">Taille</div>
        <div class="sizes" id="sizes-${p.id}">
          ${p.sizes.map((s, i) => `
            <button class="size-btn ${i === 0 ? 'active' : ''}"
              onclick="selectSize(${p.id}, '${s}', this)">${s}</button>
          `).join('')}
        </div>

        <div class="qty-row">
          <span class="qty-label">Qté</span>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <div class="qty-num" id="qty-${p.id}">1</div>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          </div>
        </div>

        <button class="add-to-cart" onclick="addToCart(${p.id})">+ Ajouter au panier</button>
      </div>
    </div>
  `).join('');

  // Initialiser la taille et quantité sélectionnées pour chaque produit
  products.forEach(p => {
    p._selectedSize = p.sizes[0];
    p._qty = 1;
  });
}

// ===== SÉLECTION DE TAILLE =====
function selectSize(productId, size, btn) {
  const product = products.find(p => p.id === productId);
  product._selectedSize = size;
  // Retirer la classe active de tous les boutons du groupe
  const container = document.getElementById(`sizes-${productId}`);
  container.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ===== GESTION DES QUANTITÉS =====
function changeQty(productId, delta) {
  const product = products.find(p => p.id === productId);
  product._qty = Math.max(1, (product._qty || 1) + delta);
  document.getElementById(`qty-${productId}`).textContent = product._qty;
}

// ===== AJOUTER AU PANIER =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const size = product._selectedSize || product.sizes[0];
  const qty  = product._qty || 1;

  // Si l'article (même id + même taille) est déjà dans le panier, augmenter la quantité
  const existing = cart.find(i => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, size, qty });
  }

  updateCartCount();
  renderCartItems();
  showToast(`"${product.name}" ajouté au panier`);

  // Réinitialiser la quantité
  product._qty = 1;
  document.getElementById(`qty-${productId}`).textContent = '1';
}

// ===== COMPTEUR PANIER (HEADER) =====
function updateCartCount() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

// ===== AFFICHAGE DES ARTICLES DU PANIER =====
function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer    = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍</div>
        <p>Votre panier est vide.<br/>Découvrez notre sélection.</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Taille : ${item.size} · Qté : ${item.qty}</div>
        <div class="cart-item-row">
          <span class="cart-item-price">${(item.price * item.qty).toLocaleString('fr-DZ')} DA</span>
          <button class="remove-item" onclick="removeItem(${idx})" title="Retirer">🗑</button>
        </div>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = total.toLocaleString('fr-DZ') + ' DA';
}

// ===== SUPPRIMER UN ARTICLE =====
function removeItem(idx) {
  cart.splice(idx, 1);
  updateCartCount();
  renderCartItems();
}

// ===== OUVRIR / FERMER LE PANNEAU PANIER =====
function openCart() {
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

// ===== OUVRIR / FERMER LE MODAL COMMANDE =====
function openCheckout() {
  closeCart();
  renderOrderSummary();
  document.getElementById('checkoutModal').classList.add('open');
  document.getElementById('modalForm').classList.remove('hidden');
  document.getElementById('successScreen').classList.remove('visible');
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('open');
}

// ===== RÉCAPITULATIF COMMANDE =====
function renderOrderSummary() {
  const lines = cart.map(i =>
    `<div class="order-line">
       <span>${i.name} ×${i.qty} (T.${i.size})</span>
       <span>${(i.price * i.qty).toLocaleString('fr-DZ')} DA</span>
     </div>`
  ).join('');
  document.getElementById('orderLines').innerHTML = lines;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('orderTotal').textContent = total.toLocaleString('fr-DZ') + ' DA';
}

// ===== EFFACER ERREURS À LA SAISIE =====
['nom', 'prenom', 'tel', 'adresse'].forEach(id => {
  const input = document.getElementById(id);
  if (!input) return;
  input.addEventListener('input', () => {
    input.classList.remove('error');
    const errKey = 'err' + id.charAt(0).toUpperCase() + id.slice(1);
    document.getElementById(errKey)?.classList.remove('visible');
  });
});

// ===== VALIDATION DU FORMULAIRE =====
function validate() {
  let valid = true;

  const rules = [
    { id: 'nom',     errId: 'errNom',     test: v => v.trim().length >= 2 },
    { id: 'prenom',  errId: 'errPrenom',  test: v => v.trim().length >= 2 },
    {
      id: 'tel', errId: 'errTel',
      // Numéro algérien : commence par 05, 06, ou 07 suivi de 8 chiffres
      test: v => /^0[567]\d{8}$/.test(v.replace(/\s/g, ''))
    },
    { id: 'adresse', errId: 'errAdresse', test: v => v.trim().length >= 5 }
  ];

  rules.forEach(({ id, errId, test }) => {
    const input = document.getElementById(id);
    const err   = document.getElementById(errId);
    if (!test(input.value)) {
      input.classList.add('error');
      err.classList.add('visible');
      valid = false;
    } else {
      input.classList.remove('error');
      err.classList.remove('visible');
    }
  });

  return valid;
}

// ===== SOUMETTRE LA COMMANDE =====
function submitOrder() {
  if (!validate()) return;

  // Générer une référence de commande unique
  const ref = 'ME-' + Date.now().toString().slice(-6);
  document.getElementById('orderRef').textContent = ref;

  // Afficher l'écran de succès
  document.getElementById('modalForm').classList.add('hidden');
  document.getElementById('successScreen').classList.add('visible');
}

// ===== CONTINUER LES ACHATS (APRÈS COMMANDE) =====
function finishOrder() {
  // Vider le panier
  cart = [];
  updateCartCount();
  renderCartItems();
  closeCheckout();

  // Réinitialiser le formulaire
  ['nom', 'prenom', 'tel', 'adresse'].forEach(id => {
    document.getElementById(id).value = '';
  });

  showToast('Merci pour votre commande !');
}

// ===== NOTIFICATION TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}