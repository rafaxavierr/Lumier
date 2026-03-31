
// ============================================
// BANCO DE DADOS DE PRODUTOS
// ============================================

const products = [
    {
        id: 1,
        name: 'Relógio Baronoir',
        price: 211000,
        category: 'relogios',
        image: 'img/lumier1.png',
        thumbnail1: 'img/lumier1.png',
        thumbnail2: 'img/lumier1.png',
        thumbnail3: 'img/lumier1.png',
        description: 'Relógio Baronoir com design elegante e minimalista, perfeito para ocasiões especiais.',
        details: 'Ouro 18k, diamante natural de 2 quilates, certificado GIA. Tamanho ajustável.'
    },
    {
        id: 2,
        name: 'Relógio Ballon Bleu',
        price: 47900,
        category: 'relogios',
        image: 'img/lumier2.png',
        thumbnail1: 'img/lumier2.png',
        thumbnail2: 'img/lumier2.png',
        thumbnail3: 'img/lumier2.png',
        description: 'Relógio Ballon Bleu com movimento automático suíço, caixa em ouro 18k.',
        details: 'Movimento automático, caixa em ouro 18k, vidro de safira, à prova d\'água até 30m.'
    },
    {
        id: 3,
        name: 'Relógio Santos Dumont',
        price: 41400,
        category: 'relogios',
        image: 'img/lumier3.png',
        thumbnail1: 'img/lumier3.png',
        thumbnail2: 'img/lumier3.png',
        thumbnail3: 'img/lumier3.png',
        description: 'Relógio Santos Dumont, homenagem ao inventor brasileiro, design retangular clássico.',
        details: 'Aço inoxidável, movimento de quartzo, vidro mineral, à prova d\'água até 50m.'
    },
    {
        id: 4,
        name: 'Relógio Tank Must',
        price: 44300,
        category: 'relogios',
        image: 'img/lumier4.png',
        thumbnail1: 'img/lumier4.png',
        thumbnail2: 'img/lumier4.png',
        thumbnail3: 'img/lumier4.png',
        description: 'Relógio Tank Must, modelo icônico com design robusto e elegante.',
        details: 'Aço inoxidável, movimento de quartzo, vidro de safira, à prova d\'água até 100m.'
    },
    {
        id: 5,
        name: 'Relógio Tank Must Oval',
        price: 120400,
        category: 'relogios',
        image: 'img/lumier5.png',
        thumbnail1: 'img/lumier5.png',
        thumbnail2: 'img/lumier5.png',
        thumbnail3: 'img/lumier5.png',
        description: 'Relógio Tank Must Oval, design oval elegante e sofisticado.',
        details: 'Ouro 18k rosa, movimento automático, vidro de safira, pulseira em couro.'
    },
    {
        id: 6,
        name: 'Anel Aura de Cristal',
        price: 82800,
        category: 'aneis',
        image: 'img/lumier7.png',
        thumbnail1: 'img/lumier7.png',
        thumbnail2: 'img/lumier7.png',
        thumbnail3: 'img/lumier7.png',
        description: 'Anel Aura de Cristal, aliança de casamento em ouro branco com diamantes.',
        details: 'Ouro branco 18k, diamantes naturais, certificado GIA, tamanho ajustável.'
    },
    {
        id: 7,
        name: 'Brincos Élise Dourée',
        price: 18900,
        category: 'brincos',
        image: 'img/lumier8.png',
        thumbnail1: 'img/lumier8.png',
        thumbnail2: 'img/lumier8.png',
        thumbnail3: 'img/lumier8.png',
        description: 'Brincos Élise Dourée, design clássico com acabamento em ouro dourado.',
        details: 'Ouro 18k, pérolas de água doce, fechos de segurança, comprimento 4cm.'
    },
    {
        id: 8,
        name: 'Anel Alliance Royale',
        price: 13400,
        category: 'aneis',
        image: 'img/lumier9.png',
        thumbnail1: 'img/lumier9.png',
        thumbnail2: 'img/lumier9.png',
        thumbnail3: 'img/lumier9.png',
        description: 'Anel Alliance Royale, design minimalista em ouro.',
        details: 'Ouro 18k, corrente ajustável de 40-45cm, peso 5g.'
    }
];

// ============================================
// VARIÁVEIS GLOBAIS
// ============================================

let cart = [];
let currentProduct = null;
let exchangeRate = 5.25;
let shippingCost = 0;
let currentUf = '';

// Tabela de frete por estado (valores em R$)
const shippingTable = {
    'SP': { standard: 20, express: 50 },
    'RJ': { standard: 25, express: 60 },
    'MG': { standard: 30, express: 70 },
    'ES': { standard: 26, express: 62 },
    'BA': { standard: 40, express: 90 },
    'RS': { standard: 35, express: 80 },
    'SC': { standard: 32, express: 75 },
    'PR': { standard: 28, express: 65 },
    'PE': { standard: 42, express: 95 },
    'CE': { standard: 45, express: 100 },
    'PA': { standard: 50, express: 110 },
    'DF': { standard: 22, express: 55 },
    'GO': { standard: 38, express: 85 },
    'MT': { standard: 48, express: 105 },
    'MS': { standard: 35, express: 80 },
    'RN': { standard: 44, express: 98 },
    'PB': { standard: 43, express: 96 },
    'AL': { standard: 41, express: 92 },
    'SE': { standard: 40, express: 90 },
    'PI': { standard: 46, express: 102 },
    'MA': { standard: 47, express: 104 },
    'AP': { standard: 52, express: 115 },
    'AM': { standard: 55, express: 120 },
    'RO': { standard: 51, express: 112 },
    'AC': { standard: 54, express: 118 },
    'RR': { standard: 56, express: 122 },
    'TO': { standard: 49, express: 108 }
};

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    fetchExchangeRate();
    renderProducts();
    renderWatches();
    updateCartCount();
});

// ============================================
// NAVEGAÇÃO (SPA)
// ============================================

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        window.scrollTo(0, 0);
        
        if (sectionId === 'cart') {
            renderCart();
        }
    }
}

// ============================================
// BUSCA E FILTROS
// ============================================

function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    searchBar.style.display = searchBar.style.display === 'none' ? 'block' : 'none';
}

function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchInput) ||
        (p.description && p.description.toLowerCase().includes(searchInput))
    );
    renderProductsGrid(filtered);
}

function applyFilters() {
    renderProducts();
}

function toggleFilter(element) {
    const filterItems = element.nextElementSibling;
    if (filterItems) {
        filterItems.style.display = filterItems.style.display === 'none' ? 'block' : 'none';
    }
}

function sortProducts(sortBy) {
    let sorted = [...products];
    
    switch(sortBy) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    renderProductsGrid(sorted);
}

// ============================================
// RENDERIZAÇÃO DE PRODUTOS
// ============================================

function renderProducts() {
    renderProductsGrid(products);
}

function renderProductsGrid(productsToRender) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">R$ ${formatPrice(product.price)}</p>
            <p class="price-usd">US$ ${formatPrice(product.price / exchangeRate)}</p>
            <button onclick="event.stopPropagation(); addToCart(${product.id})">Adicionar</button>
        </div>
    `).join('');
}

function renderWatches() {
    const watchesGrid = document.getElementById('watchesGrid');
    if (!watchesGrid) return;

    const watches = products.filter(p => p.category === 'relogios');
    watchesGrid.innerHTML = watches.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">R$ ${formatPrice(product.price)}</p>
            <p class="price-usd">US$ ${formatPrice(product.price / exchangeRate)}</p>
            <button onclick="event.stopPropagation(); addToCart(${product.id})">Adicionar</button>
        </div>
    `).join('');
}

// ============================================
// DETALHES DO PRODUTO
// ============================================

function showProductDetail(productId) {
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) return;

    document.getElementById('productName').textContent = currentProduct.name;
    document.getElementById('productDescription').textContent = currentProduct.description || 'Produto de luxo com acabamento premium.';
    document.getElementById('productDetails').textContent = currentProduct.details || 'Material de alta qualidade, certificado de autenticidade incluso.';
    document.getElementById('mainImage').src = currentProduct.image;
    
    document.getElementById('productPriceBRL').textContent = `R$ ${formatPrice(currentProduct.price)}`;
    document.getElementById('productPriceUSD').textContent = `US$ ${formatPrice(currentProduct.price / exchangeRate)}`;

    // Renderizar thumbnails
    const thumbnails = document.getElementById('thumbnails');
    if (thumbnails) {
        thumbnails.innerHTML = `
            <img src="${currentProduct.thumbnail1}" alt="Thumbnail 1" onclick="document.getElementById('mainImage').src = this.src">
            <img src="${currentProduct.thumbnail2}" alt="Thumbnail 2" onclick="document.getElementById('mainImage').src = this.src">
            <img src="${currentProduct.thumbnail3}" alt="Thumbnail 3" onclick="document.getElementById('mainImage').src = this.src">
        `;
    }

    // Renderizar sugestões
    const suggestions = products.filter(p => p.category === currentProduct.category && p.id !== productId).slice(0, 3);
    const suggestionsGrid = document.getElementById('suggestionsGrid');
    if (suggestionsGrid) {
        suggestionsGrid.innerHTML = suggestions.map(product => `
            <div class="product-card" onclick="showProductDetail(${product.id})">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">R$ ${formatPrice(product.price)}</p>
                <p class="price-usd">US$ ${formatPrice(product.price / exchangeRate)}</p>
            </div>
        `).join('');
    }

    showSection('product-detail');
}

// ============================================
// CARRINHO 
// ============================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    
    // Feedback visual
    const productName = product.name;
    showToast(`${productName} adicionado ao carrinho!`);
}

function addToCartFromDetail() {
    if (currentProduct) {
        addToCart(currentProduct.id);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
}

function updateCartItemQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = parseInt(quantity);
        if (isNaN(newQuantity) || newQuantity < 1) {
            item.quantity = 1;
        } else {
            item.quantity = newQuantity;
        }
        saveCart();
        renderCart();
        updateCartCount();
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        updateCartSummary();
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>R$ ${formatPrice(item.price)}</p>
            </div>
            <div class="cart-item-actions">
                <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateCartItemQuantity(${item.id}, this.value)">
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remover</button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + shippingCost;
    const totalUSD = total / exchangeRate;

    const subtotalEl = document.getElementById('subtotal');
    const shippingCostEl = document.getElementById('shippingCost');
    const totalEl = document.getElementById('total');
    const totalUSDElement = document.getElementById('totalUSD');

    if (subtotalEl) subtotalEl.textContent = `R$ ${formatPrice(subtotal)}`;
    if (shippingCostEl) shippingCostEl.textContent = `R$ ${formatPrice(shippingCost)}`;
    if (totalEl) totalEl.textContent = `R$ ${formatPrice(total)}`;
    if (totalUSDElement) totalUSDElement.textContent = `US$ ${formatPrice(totalUSD)}`;
}

function saveCart() {
    localStorage.setItem('lumierCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('lumierCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
        cartCountEl.textContent = count;
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Seu carrinho está vazio!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + shippingCost;
    const totalUSD = total / exchangeRate;

    showToast(`Compra finalizada! Total: R$ ${formatPrice(total)} (US$ ${formatPrice(totalUSD)})`);
    
    cart = [];
    shippingCost = 0;
    saveCart();
    updateCartCount();
    renderCart();
    showSection('home');
}

// =====================
// FRETE E API CEP 
// =====================

async function fetchAddressByCep(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        
        if (data.erro) {
            return { error: 'CEP não encontrado' };
        }
        
        return {
            uf: data.uf,
            city: data.localidade,
            street: data.logradouro,
            neighborhood: data.bairro,
            cep: data.cep
        };
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        return { error: 'Erro ao consultar CEP' };
    }
}

async function calculateShipping() {
    const zipCode = document.getElementById('zipCode').value.replace(/\D/g, '');
    
    if (zipCode.length !== 8) {
        const shippingResult = document.getElementById('shippingResult');
        if (shippingResult) {
            shippingResult.innerHTML = '<span style="color: red;">CEP inválido! Digite 8 dígitos.</span>';
        }
        return;
    }

    const shippingResult = document.getElementById('shippingResult');
    if (shippingResult) {
        shippingResult.innerHTML = '<em>Buscando CEP...</em>';
    }

    try {
        const address = await fetchAddressByCep(zipCode);
        
        if (address.error) {
            if (shippingResult) {
                shippingResult.innerHTML = `<span style="color: red;">${address.error}</span>`;
            }
            return;
        }

        currentUf = address.uf;
        const shipping = shippingTable[currentUf];
        
        if (!shipping) {
            if (shippingResult) {
                shippingResult.innerHTML = `<span style="color: red;">Não entregamos no estado ${currentUf} ainda.</span>`;
            }
            return;
        }

        shippingCost = shipping.standard;
        updateCartSummary();

        if (shippingResult) {
            shippingResult.innerHTML = `
                <strong> ${address.city} - ${currentUf}</strong><br>
                <strong>Frete Padrão:</strong> R$ ${formatPrice(shipping.standard)}<br>
                <small>Entrega em 7-10 dias úteis</small><br>
                <strong> Frete Expresso:</strong> R$ ${formatPrice(shipping.express)}<br>
                <small>Entrega em 2-3 dias úteis</small>
            `;
        }

        showToast(`Frete calculado para ${address.city}/${currentUf}: R$ ${formatPrice(shipping.standard)}`);
        
        // Atualiza o summary se estiver na página do carrinho
        if (document.getElementById('cart').classList.contains('active')) {
            updateCartSummary();
        }
        
    } catch (error) {
        console.error('Erro:', error);
        if (shippingResult) {
            shippingResult.innerHTML = '<span style="color: red;">Erro ao calcular frete. Tente novamente.</span>';
        }
    }
}


// Função para selecionar frete padrão
function selectStandardShipping() {
    if (currentUf && shippingTable[currentUf]) {
        shippingCost = shippingTable[currentUf].standard;
        updateCartSummary();
        showToast(`Frete padrão selecionado: R$ ${formatPrice(shippingCost)}`);
        if (document.getElementById('cart').classList.contains('active')) {
            renderCart();
        }
    }
}

// ============================================
// API DE CÂMBIO
// ============================================

async function fetchExchangeRate() {
    try {
        const response = await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL');
        const data = await response.json();
        exchangeRate = parseFloat(data.USDBRL.bid);
        
        // Atualizar preços em dólar se houver produtos renderizados
        if (document.getElementById('productsGrid')) {
            renderProducts();
            renderWatches();
        }
    } catch (error) {
        console.error('Erro ao buscar taxa de câmbio:', error);
        exchangeRate = 5.25;
    }
}

// ============================================
// CARROSEL
// ============================================

function scrollCarousel(direction) {
    const carousel = document.getElementById('carousel');
    if (carousel) {
        const scrollAmount = 250;
        carousel.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    }
}

// ============================================
// TOAST NOTIFICATION
// ============================================

function showToast(message) {
    // Criar elemento toast se não existir
    let toast = document.querySelector('.toast-notification');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast-notification';
        document.body.appendChild(toast);
        
        // Adicionar estilo do toast
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #D4AF37;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: bold;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        `;
    }
    
    toast.textContent = message;
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 3000);
}

// ============================================
// UTILITÁRIOS
// ============================================

function formatPrice(price) {
    return price.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Atualizar taxa de câmbio a cada 5 minutos
setInterval(fetchExchangeRate, 5 * 60 * 1000);