// script.js
// CONSTANTS
const WHATSAPP_NUMBER = '5581999491400';
const CART_STORAGE_KEY = 'loja_cart';
const IMG_PATH = 'img/'; // Pasta das imagens

// STATE
let catalogo = [];
let carrinho = [];
let catAtiva = 'Todos';

// DADOS EMBUTIDOS (com campo de imagem)
const DATA = {
  categories: [
    { id: 1, name: "Relógios", emoji: "⌚" },
    { id: 2, name: "Caixas de Som", emoji: "🔊" },
    { id: 3, name: "Receptores", emoji: "📡" },
    { id: 4, name: "Apple", emoji: "🍎" },
    { id: 5, name: "Xiaomi", emoji: "📱" },
    { id: 6, name: "Note 14", emoji: "📲" },
    { id: 7, name: "Note 15", emoji: "📲" },
    { id: 8, name: "POCO C", emoji: "📱" },
    { id: 9, name: "POCO M/X", emoji: "📱" },
    { id: 10, name: "Realme", emoji: "📱" }
  ],
  products: [
    { id: 1, name: "Alexa Echo 5", description: "Caixa de som com tela inteligente", price: "599.90", categoryId: 2, stock: 15, image: "Captura de tela 2026-04-03 000508.png" },
    { id: 2, name: "Alexa Pop", description: "Caixa de som inteligente Amazon", price: "449.90", categoryId: 2, stock: 20, image: "Captura de tela 2026-04-03 000422.png" },
    { id: 3, name: "Amazfit Active 2 Premium", description: "Relógio premium com design elegante", price: "1299.90", categoryId: 1, stock: 8, image: "Captura de tela 2026-04-03 000351.png" },
    { id: 4, name: "Amazfit Bip 6", description: "Relógio inteligente com bateria longa", price: "799.90", categoryId: 1, stock: 12, image: "Captura de tela 2026-04-03 000303.png" },
    { id: 5, name: "Amazfit GTS 4 Mini", description: "Relógio compacto e elegante", price: "899.90", categoryId: 1, stock: 10, image: "WhatsApp Image 2026-04-04 at 17.43.06.jpeg" },
    { id: 6, name: "Amazfit GTS 4", description: "Relógio AMOLED de alta qualidade", price: "1199.90", categoryId: 1, stock: 7, image: "WhatsApp Image 2026-04-04 at 17.43.06.jpeg" },
    { id: 7, name: "Amazfit T-Rex 2", description: "Relógio robusto para esportes", price: "1499.90", categoryId: 1, stock: 5, image: "WhatsApp Image 2026-04-04 at 17.48.51.jpeg" },
    { id: 8, name: "Apple Watch Series 9", description: "Relógio inteligente Apple premium", price: "3999.90", categoryId: 4, stock: 3, image: "WhatsApp Image 2026-04-04 at 17.49.59.jpeg" },
    { id: 9, name: "Apple Watch SE", description: "Relógio Apple acessível", price: "2299.90", categoryId: 4, stock: 6, image: "WhatsApp Image 2026-04-04 at 17.51.09.jpeg" },
    { id: 10, name: "AirPods Pro", description: "Fones de ouvido wireless premium", price: "2199.90", categoryId: 4, stock: 4, image: "WhatsApp Image 2026-04-04 at 17.52.40.jpeg" },
    { id: 11, name: "iPhone 15 Pro", description: "Smartphone Apple topo de linha", price: "8500.00", categoryId: 4, stock: 2, image: "WhatsApp Image 2026-04-04 at 17.37.03.jpeg" },
    { id: 12, name: "iPhone 15", description: "Smartphone Apple versão padrão", price: "6999.90", categoryId: 4, stock: 5, image: "Captura de tela 2026-04-03 001449.png" },
    { id: 13, name: "Redmi Note 14", description: "Smartphone Xiaomi com grande tela", price: "1899.90", categoryId: 6, stock: 18, image: "Captura de tela 2026-04-03 002243.png" },
    { id: 14, name: "Redmi Note 14 Pro", description: "Versão Pro do Redmi Note 14", price: "2299.90", categoryId: 6, stock: 12, image: "Captura de tela 2026-04-03 002800.png" },
    { id: 15, name: "Redmi 14C", description: "Smartphone Xiaomi entrada", price: "999.90", categoryId: 5, stock: 25, image: "WhatsApp Image 2026-04-04 at 17.56.25.jpeg" },
    { id: 16, name: "Redmi 13C", description: "Smartphone Xiaomi com câmera 50MP", price: "1199.90", categoryId: 5, stock: 20, image: "WhatsApp Image 2026-04-04 at 17.57.54.jpeg" },
    { id: 17, name: "Note 15 Pro", description: "Smartphone com processador top", price: "2799.90", categoryId: 7, stock: 8, image: "Captura de tela 2026-04-03 003321.png" },
    { id: 18, name: "Note 15", description: "Smartphone versão padrão", price: "2199.90", categoryId: 7, stock: 14, image: "Captura de tela 2026-04-03 003153.png" },
    { id: 19, name: "POCO C75", description: "Smartphone POCO com bateria 5000mAh", price: "899.90", categoryId: 8, stock: 22, image: "WhatsApp Image 2026-04-04 at 18.02.26.jpeg" },
    { id: 20, name: "POCO C65", description: "Smartphone POCO com câmera dupla", price: "799.90", categoryId: 8, stock: 18, image: "WhatsApp Image 2026-04-04 at 18.07.38.jpeg" },
    { id: 21, name: "POCO M6 Pro", description: "Smartphone POCO com tela 120Hz", price: "1499.90", categoryId: 9, stock: 10, image: "WhatsApp Image 2026-04-04 at 18.08.50.jpeg" },
    { id: 22, name: "POCO X6 Pro", description: "Smartphone POCO topo de linha", price: "2499.90", categoryId: 9, stock: 6, image: "WhatsApp Image 2026-04-04 at 18.10.01.jpeg" },
    { id: 23, name: "POCO X6", description: "Smartphone POCO versão padrão", price: "1999.90", categoryId: 9, stock: 9, image: "WhatsApp Image 2026-04-04 at 18.11.06.jpeg" },
    { id: 24, name: "Realme 13 Pro", description: "Smartphone Realme com câmera 50MP", price: "1899.90", categoryId: 10, stock: 11, image: "WhatsApp Image 2026-04-04 at 18.12.29.jpeg" },
    { id: 25, name: "Realme 13", description: "Smartphone Realme versão padrão", price: "1399.90", categoryId: 10, stock: 16, image: "WhatsApp Image 2026-04-04 at 18.14.06.jpeg" },
    { id: 26, name: "Realme 12 Pro", description: "Smartphone Realme anterior", price: "1699.90", categoryId: 10, stock: 7, image: "WhatsApp Image 2026-04-04 at 18.14.55.jpeg" },
    { id: 27, name: "Mi Band 8", description: "Pulseira inteligente Xiaomi", price: "299.90", categoryId: 1, stock: 30, image: "WhatsApp Image 2026-04-04 at 18.06.47.jpeg" },
    { id: 28, name: "Mi Band 7", description: "Pulseira inteligente versão anterior", price: "249.90", categoryId: 1, stock: 25, image: "WhatsApp Image 2026-04-04 at 18.16.30.jpeg" },
    { id: 29, name: "Mi Watch Lite", description: "Relógio inteligente Xiaomi básico", price: "399.90", categoryId: 1, stock: 15, image: "WhatsApp Image 2026-04-04 at 18.17.47.jpeg" },
    { id: 30, name: "Soundcore by Anker", description: "Caixa de som portátil premium", price: "699.90", categoryId: 2, stock: 10, image: "WhatsApp Image 2026-04-04 at 18.19.51.jpeg" },
    { id: 31, name: "JBL Go 3", description: "Caixa de som portátil compacta", price: "399.90", categoryId: 2, stock: 18, image: "Captura de tela 2026-04-03 000536.png" },
    { id: 32, name: "Sony WH-CH720N", description: "Fone de ouvido com cancelamento", price: "899.90", categoryId: 2, stock: 8, image: "WhatsApp Image 2026-04-04 at 18.23.24.jpeg" },
    { id: 33, name: "Receptor Sky", description: "Receptor de TV por satélite", price: "450.00", categoryId: 3, stock: 12, image: "WhatsApp Image 2026-04-04 at 18.24.53.jpeg" },
    { id: 34, name: "Receptor Claro", description: "Receptor de TV a cabo", price: "380.00", categoryId: 3, stock: 14, image: "WhatsApp Image 2026-04-04 at 18.26.37.jpeg" },
    { id: 35, name: "Receptor Vivo", description: "Receptor de TV fibra óptica", price: "420.00", categoryId: 3, stock: 10, image: "WhatsApp Image 2026-04-04 at 18.27.44.jpeg" },
    { id: 36, name: "Redmi Watch 3", description: "Relógio inteligente Xiaomi", price: "699.90", categoryId: 1, stock: 9, image: "WhatsApp Image 2026-04-04 at 18.28.33.jpeg" },
    { id: 37, name: "Redmi Watch 4", description: "Relógio inteligente versão nova", price: "799.90", categoryId: 1, stock: 7, image: "WhatsApp Image 2026-04-04 at 18.29.20.jpeg" },
    { id: 38, name: "Fone Xiaomi Buds 4", description: "Fone wireless Xiaomi", price: "599.90", categoryId: 2, stock: 13, image: "WhatsApp Image 2026-04-04 at 18.30.31.jpeg" },
    { id: 39, name: "Fone Xiaomi Buds 3", description: "Fone wireless versão anterior", price: "499.90", categoryId: 2, stock: 16, image: "WhatsApp Image 2026-04-04 at 18.31.32.jpeg" },
    { id: 40, name: "Tablet Xiaomi Pad 6", description: "Tablet Xiaomi 11 polegadas", price: "2499.90", categoryId: 5, stock: 5, image: "WhatsApp Image 2026-04-04 at 18.33.09.jpeg" },
    { id: 41, name: "Tablet Samsung Tab A9", description: "Tablet Samsung 8 polegadas", price: "1299.90", categoryId: 5, stock: 8, image: "WhatsApp Image 2026-04-04 at 18.34.09.jpeg" },
    { id: 42, name: "iPad Air", description: "Tablet Apple Air", price: "5999.90", categoryId: 4, stock: 3, image: "WhatsApp Image 2026-04-04 at 18.34.58.jpeg" },
    { id: 43, name: "iPad Mini", description: "Tablet Apple compacto", price: "4999.90", categoryId: 4, stock: 4, image: "Captura de tela 2026-04-03 001221.png" },
    { id: 44, name: "Carregador Rápido 65W", description: "Carregador USB-C rápido", price: "199.90", categoryId: 5, stock: 40, image: "WhatsApp Image 2026-04-04 at 18.36.37.jpeg" },
    { id: 45, name: "Carregador Rápido 120W", description: "Carregador super rápido", price: "349.90", categoryId: 5, stock: 25, image: "WhatsApp Image 2026-04-04 at 18.37.51.jpeg" },
    { id: 46, name: "Cabo USB-C 2m", description: "Cabo de carregamento resistente", price: "79.90", categoryId: 5, stock: 50, image: "WhatsApp Image 2026-04-04 at 18.39.19.jpeg" },
    { id: 47, name: "Capa Protetora Premium", description: "Capa de silicone para smartphone", price: "89.90", categoryId: 5, stock: 60, image: "WhatsApp Image 2026-04-04 at 18.40.27.jpeg" },
    { id: 48, name: "Película de Vidro", description: "Película de proteção para tela", price: "49.90", categoryId: 5, stock: 80, image: "WhatsApp Image 2026-04-04 at 18.41.55.jpeg" },
    { id: 49, name: "Suporte para Celular", description: "Suporte de carro magnético", price: "59.90", categoryId: 5, stock: 45, image: "WhatsApp Image 2026-04-04 at 18.43.10.jpeg" },
    { id: 50, name: "Powerbank 20000mAh", description: "Bateria externa de alta capacidade", price: "199.90", categoryId: 5, stock: 30, image: "WhatsApp Image 2026-04-04 at 18.43.58.jpeg" },
    { id: 51, name: "Powerbank 30000mAh", description: "Bateria externa mega capacidade", price: "299.90", categoryId: 5, stock: 20, image: "WhatsApp Image 2026-04-04 at 18.44.49.jpeg" },
    { id: 52, name: "Relógio Garmin Epix", description: "Relógio esportivo premium", price: "3999.90", categoryId: 1, stock: 2, image: "WhatsApp Image 2026-04-04 at 18.46.02.jpeg" },
    { id: 53, name: "Relógio Garmin Fenix 7", description: "Relógio esportivo topo", price: "3499.90", categoryId: 1, stock: 3, image: "WhatsApp Image 2026-04-04 at 18.47.00.jpeg" },
    { id: 54, name: "Realme Buds Air", description: "Fone wireless Realme", price: "699.90", categoryId: 10, stock: 11, image: "WhatsApp Image 2026-04-04 at 18.48.05.jpeg" },
    { id: 55, name: "Realme Pad", description: "Tablet Realme 11 polegadas", price: "1999.90", categoryId: 10, stock: 6, image: "WhatsApp Image 2026-04-04 at 18.49.23.jpeg" },
    { id: 56, name: "Realme Watch S", description: "Relógio inteligente Realme", price: "899.90", categoryId: 10, stock: 8, image: "WhatsApp Image 2026-04-04 at 18.50.11.jpeg" },
    { id: 57, name: "iPhone 13 128GB", description: "Smartphone Apple com tela Super Retina XDR", price: "3799.90", categoryId: 4, stock: 10, image: "WhatsApp Image 2026-04-04 at 21.07.57.jpeg" },
    { id: 58, name: "iPhone 14 128GB", description: "Smartphone Apple com câmera avançada", price: "4599.90", categoryId: 4, stock: 8, image: "WhatsApp Image 2026-04-04 at 21.10.47 (1).jpeg" },
    { id: 59, name: "iPhone 14 Pro Max 128GB", description: "Smartphone Apple premium com tela grande", price: "7599.90", categoryId: 4, stock: 5, image: "WhatsApp Image 2026-04-04 at 21.10.47 (1).jpeg" },
    { id: 60, name: "iPhone 15 128GB", description: "Smartphone Apple com Dynamic Island", price: "5499.90", categoryId: 4, stock: 7, image: "Captura de tela 2026-04-03 001449.png" },
    { id: 61, name: "iPhone 16 128GB", description: "Smartphone Apple mais recente", price: "6999.90", categoryId: 4, stock: 4, image: "Captura de tela 2026-04-03 001522.png" },
    { id: 62, name: "iPhone 17 Pro Max 256GB", description: "Smartphone Apple topo de linha com 256GB", price: "10999.90", categoryId: 4, stock: 2, image: "Captura de tela 2026-04-03 001547.png" }
  ]
};

// Restante do código permanece igual...
// (Todas as funções: carregarDados, getImagemUrl, init, toggleCart, salvarCarrinho, atualizarCartUI, adicionarItem, mudarQty, limparCarrinho, finalizarWhatsApp, getProduto, renderTabs, setCategoria, filtrar, renderProdutos, renderCard, getEmojiPorCategoria, mostrarToast)

// FUNÇÃO PARA CARREGAR DADOS
function carregarDados() {
  catalogo = DATA.products.reduce((acc, product) => {
    const categoryId = product.categoryId;
    const category = DATA.categories.find(c => c.id === categoryId);
    
    let catObj = acc.find(c => c.id === categoryId);
    if (!catObj) {
      catObj = {
        id: categoryId,
        categoria: category.name,
        emoji: category.emoji,
        produtos: []
      };
      acc.push(catObj);
    }
    
    catObj.produtos.push({
      id: product.id,
      nome: product.name,
      descricao: product.description,
      preco: product.price,
      categoria: category.name,
      estoque: product.stock,
      imagem: product.image || null
    });
    
    return acc;
  }, []);
  
  // Ordenar por ID da categoria
  catalogo.sort((a, b) => a.id - b.id);
}

// FUNÇÃO PARA VERIFICAR SE IMAGEM EXISTE
function getImagemUrl(imagem) {
  if (!imagem) return null;
  return `${IMG_PATH}${imagem}`;
}

// INITIALIZATION
function init() {
  carregarDados();

  // Load cart from localStorage
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  if (savedCart) {
    try {
      carrinho = JSON.parse(savedCart);
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
      carrinho = [];
    }
  }

  // Render initial state
  renderTabs();
  renderProdutos();
  atualizarCartUI();

  // Event listeners
  cartBtn.addEventListener('click', toggleCart);
  closeCartBtn.addEventListener('click', toggleCart);
  cartOverlay.addEventListener('click', toggleCart);
  clearCartBtn.addEventListener('click', limparCarrinho);
  wppBtn.addEventListener('click', finalizarWhatsApp);
  searchInput.addEventListener('input', filtrar);
}

// CART FUNCTIONS
function toggleCart() {
  cartDrawer.classList.toggle('active');
  cartOverlay.classList.toggle('active');
}

function salvarCarrinho() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(carrinho));
}

function atualizarCartUI() {
  const total = carrinho.reduce((sum, item) => sum + parseFloat(item.preco) * item.quantidade, 0);
  const totalQty = carrinho.reduce((sum, item) => sum + item.quantidade, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

  if (carrinho.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Seu carrinho está vazio</p>
      </div>
    `;
  } else {
    cartItems.innerHTML = carrinho.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.nome}</div>
          <div class="cart-item-price">R$ ${item.preco}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn-sm" onclick="mudarQty(${item.id}, -1)">−</button>
          <span class="qty-value-sm">${item.quantidade}</span>
          <button class="qty-btn-sm" onclick="mudarQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join('');
  }

  wppBtn.disabled = carrinho.length === 0;
}

function adicionarItem(id) {
  const produto = getProduto(id);
  if (!produto) return;

  const existing = carrinho.find(item => item.id === id);
  if (existing) {
    existing.quantidade++;
  } else {
    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: 1
    });
  }

  salvarCarrinho();
  atualizarCartUI();
  renderProdutos();

  const nomeCurto = produto.nome.split(' ').slice(0, 3).join(' ');
  mostrarToast(`✓ ${nomeCurto} adicionado`);
}

function mudarQty(id, delta) {
  const idx = carrinho.findIndex(item => item.id === id);
  if (idx === -1) return;

  carrinho[idx].quantidade += delta;

  if (carrinho[idx].quantidade <= 0) {
    carrinho.splice(idx, 1);
  }

  salvarCarrinho();
  atualizarCartUI();
  renderProdutos();
}

function limparCarrinho() {
  if (!confirm('Limpar todos os itens do carrinho?')) return;
  carrinho = [];
  salvarCarrinho();
  atualizarCartUI();
  renderProdutos();
}

function finalizarWhatsApp() {
  if (carrinho.length === 0) return;

  try {
    const itemsList = carrinho
      .map(item => `• ${item.nome} (${item.quantidade}x) - R$ ${(parseFloat(item.preco) * item.quantidade).toFixed(2)}`)
      .join('%0A');

    const total = carrinho.reduce((sum, item) => sum + parseFloat(item.preco) * item.quantidade, 0);

    const message = `🛍️ *NOVO PEDIDO*%0A%0A*Itens do Pedido:*%0A${itemsList}%0A%0A*Total:* R$ ${total.toFixed(2)}%0A%0A---`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    carrinho = [];
    salvarCarrinho();
    atualizarCartUI();
    toggleCart();
    mostrarToast('✓ Pedido enviado para WhatsApp!');
  } catch (error) {
    console.error('Erro ao enviar para WhatsApp:', error);
    mostrarToast('Erro ao enviar pedido');
  }
}

// PRODUCT FUNCTIONS
function getProduto(id) {
  for (const cat of catalogo) {
    const produto = cat.produtos.find(p => p.id === id);
    if (produto) return produto;
  }
  return null;
}

function renderTabs() {
  const tabs = ['Todos', ...catalogo.map(c => c.categoria)];
  catTabs.innerHTML = tabs.map(cat => `
    <button class="cat-tab ${cat === catAtiva ? 'active' : ''}" onclick="setCategoria('${cat.replace(/'/g, "\\'")}')">${cat}</button>
  `).join('');
}

function setCategoria(cat) {
  catAtiva = cat;
  searchInput.value = '';
  renderTabs();
  renderProdutos();
  mainContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filtrar() {
  catAtiva = 'Todos';
  renderTabs();
  renderProdutos();
}

function renderProdutos() {
  const busca = searchInput.value.toLowerCase();

  let secoes = catalogo;
  if (catAtiva !== 'Todos') {
    secoes = secoes.filter(c => c.categoria === catAtiva);
  }

  if (busca) {
    secoes = secoes.map(cat => ({
      ...cat,
      produtos: cat.produtos.filter(p => p.nome.toLowerCase().includes(busca))
    })).filter(c => c.produtos.length > 0);
  }

  if (secoes.length === 0 || secoes.every(s => s.produtos.length === 0)) {
    mainContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <p>Nenhum produto encontrado.</p>
      </div>
    `;
    return;
  }

  mainContent.innerHTML = secoes.map(cat => `
    <div class="section-header">
      <span class="section-emoji">${cat.emoji}</span>
      <h2>${cat.categoria}</h2>
      <span class="section-count">${cat.produtos.length} produto${cat.produtos.length !== 1 ? 's' : ''}</span>
    </div>
    <div class="grid">
      ${cat.produtos.map(p => renderCard(p)).join('')}
    </div>
  `).join('');
}

function renderCard(p) {
  const noCart = carrinho.find(i => i.id === p.id);
  const precoFormatado = `R$ ${parseFloat(p.preco).toFixed(2).replace('.', ',')}`;
  const imagemUrl = getImagemUrl(p.imagem);
  
  // Se não tiver imagem, mostra um placeholder com emoji
  const imagemHtml = imagemUrl ? 
    `<div class="product-image-container">
       <img class="product-image" src="${imagemUrl}" alt="${p.nome}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%25%22 height=%22100%25%22 viewBox=%220 0 100 100%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%2316161f%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%235a5a72%22 font-size=%2214%22%3E📷%3C/text%3E%3C/svg%3E'">
     </div>` :
    `<div class="product-image-placeholder">
       <span class="product-emoji">${getEmojiPorCategoria(p.categoria)}</span>
     </div>`;

  return `
    <div class="product-card" id="card-${p.id}">
      ${imagemHtml}
      <div class="product-name">${p.nome}</div>
      ${p.descricao ? `<div class="product-desc">${p.descricao}</div>` : ''}
      <div class="product-price">${precoFormatado}</div>
      ${noCart ? `
        <div class="in-cart-indicator visible" id="ind-${p.id}">
          <button class="qty-btn" onclick="mudarQty(${p.id}, -1)">−</button>
          <span class="qty-value" id="qty-${p.id}">${noCart.quantidade}</span>
          <button class="qty-btn" onclick="mudarQty(${p.id}, 1)">+</button>
        </div>
        <button class="add-btn" style="display:none" id="addbtn-${p.id}" onclick="adicionarItem(${p.id})">+ Adicionar</button>
      ` : `
        <div class="in-cart-indicator" id="ind-${p.id}">
          <button class="qty-btn" onclick="mudarQty(${p.id}, -1)">−</button>
          <span class="qty-value" id="qty-${p.id}">1</span>
          <button class="qty-btn" onclick="mudarQty(${p.id}, 1)">+</button>
        </div>
        <button class="add-btn" id="addbtn-${p.id}" onclick="adicionarItem(${p.id})">+ Adicionar</button>
      `}
    </div>
  `;
}

// Função auxiliar para pegar emoji baseado na categoria (fallback)
function getEmojiPorCategoria(categoria) {
  const emojis = {
    'Relógios Xiaomi': '⌚',
    'Caixas de Som': '🔊',
    'Receptores': '📡',
    'Apple': '🍎',
    'Xiaomi Redmi': '📱',
    'Note 14': '📲',
    'Note 15': '📲',
    'POCO C': '📱',
    'POCO M/X': '📱',
    'Realme': '📱'
  };
  return emojis[categoria] || '📦';
}

// TOAST
function mostrarToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// TORNAR FUNÇÕES GLOBAIS PARA ONCLICK
window.mudarQty = mudarQty;
window.adicionarItem = adicionarItem;
window.setCategoria = setCategoria;

// START
document.addEventListener('DOMContentLoaded', init);