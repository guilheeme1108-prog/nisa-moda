/**
 * NISA MODA FITNESS — E-Commerce Engine
 * Catálogo de Produtos, Seletor de Cores/Tamanhos, Galeria e Sacola Inteligente
 *
 * DICA PARA ATUALIZAR PREÇOS:
 * Basta alterar o campo `price` (ex: 159.90) na lista `PRODUCTS` abaixo!
 */

const PRODUCTS = [
    {
        id: 'conjunto-3-pecas',
        name: 'Conjunto 3 Peças',
        category: 'conjuntos',
        categoryLabel: 'Conjuntos',
        price: 70.00,
        badge: 'Lançamento',
        badgeType: 'rose',
        focalPoint: 'center 62%',
        description: 'Conjunto fitness completo de 3 peças com top frente única, faixa e short confortável de cós alto. Versatilidade e estilo para todos os treinos.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Off White',
                hex: '#F3EFE6',
                front: 'img/conjunto-3-pecas/off-white-frente.jpg',
                back: 'img/conjunto-3-pecas/off-white-costas.jpg',
                stock: { G: 1 },
                extraPhotos: []
            },
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/conjunto-3-pecas/preto-frente.jpg',
                back: 'img/conjunto-3-pecas/preto-costas.jpg',
                stock: { M: 1, G: 1 },
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'conjunto-body',
        name: 'Conjunto Body',
        category: 'conjuntos',
        categoryLabel: 'Conjuntos',
        price: 75.00,
        badge: 'Lançamento',
        badgeType: 'rose',
        focalPoint: 'center 65%',
        description: 'Conjunto moderno com body de modelagem anatômica e short soltinho de cintura alta. Caimento impecável, conforto absoluto e detalhe exclusivo no recorte.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Marsala',
                hex: '#6B1D26',
                front: 'img/conjunto-body/marsala-frente.jpg',
                back: 'img/conjunto-body/marsala-costas.jpg',
                stock: { M: 1, G: 1 },
                extraPhotos: [
                    'img/conjunto-body/marsala-detalhe.jpg'
                ]
            },
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/conjunto-body/preto-frente.jpg',
                back: 'img/conjunto-body/preto-costas.jpg',
                stock: { M: 1 },
                extraPhotos: [
                    'img/conjunto-body/preto-detalhe.jpg'
                ]
            }
        ],
        extraPhotos: []
    },
    {
        id: 'conjunto-calca',
        name: 'Conjunto Calça',
        category: 'conjuntos',
        categoryLabel: 'Conjuntos',
        price: 70.00,
        badge: 'Lançamento',
        badgeType: 'rose',
        focalPoint: 'center 68%',
        description: 'Conjunto de top com ótima sustentação e calça legging de cós alto que modela o corpo com zero transparência e toque macio.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Rosa',
                hex: '#C96B72',
                front: 'img/conjunto-calca/rosa-frente.jpg',
                back: 'img/conjunto-calca/rosa-costas.jpg',
                stock: { M: 1 },
                extraPhotos: []
            },
            {
                name: 'Marrom',
                hex: '#5A3321',
                front: 'img/conjunto-calca/marrom-frente.jpg',
                back: 'img/conjunto-calca/marrom-costas.jpg',
                stock: { M: 1, G: 1 },
                extraPhotos: []
            },
            {
                name: 'Roxo',
                hex: '#3F136B',
                front: 'img/conjunto-calca/acai-frente.jpg',
                back: 'img/conjunto-calca/acai-costas.jpg',
                stock: { M: 1, G: 1 },
                extraPhotos: []
            },
            {
                name: 'Azul Bebê',
                hex: '#7BAFD4',
                front: 'img/conjunto-calca/azul-frente.jpg',
                back: 'img/conjunto-calca/azul-costas.jpg',
                stock: { M: 1 },
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'conjunto-flare',
        name: 'Conjunto Flare',
        category: 'conjuntos',
        categoryLabel: 'Conjuntos',
        price: 80.00,
        badge: 'Lançamento',
        badgeType: 'rose',
        focalPoint: 'center 68%',
        description: 'Conjunto elegante com calça flare de cintura alta e top frente única. Alonga a silhueta e vai da academia ao dia a dia com sofisticação.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/conjunto-flare/preto-frente.jpg',
                back: 'img/conjunto-flare/preto-costas.jpg',
                stock: { M: 1, G: 1 },
                extraPhotos: []
            },
            {
                name: 'Terracota',
                hex: '#9E3E26',
                front: 'img/conjunto-flare/terracota-frente.jpg',
                back: 'img/conjunto-flare/terracota-costas.jpg',
                stock: { M: 1 },
                extraPhotos: []
            },
            {
                name: 'Azul',
                hex: '#1E60B8',
                front: 'img/conjunto-flare/azul-frente.jpg',
                back: 'img/conjunto-flare/azul-costas.jpg',
                stock: { G: 1 },
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'casaquinho-nisa',
        name: 'Casaquinho Nisa',
        category: 'tops',
        categoryLabel: 'Tops & Blusas',
        price: 50.00,
        badge: 'Lançamento',
        badgeType: 'rose',
        focalPoint: 'center 42%',
        description: 'Casaquinho fitness leve com zíper frontal, recortes anatômicos que valorizam a silhueta e tecido respirável de toque suave.',
        sizes: ['U'],
        colors: [
            {
                name: 'Branco',
                hex: '#F3F2EE',
                front: 'img/casaquinho/off-white-frente.jpg',
                back: null,
                focalPoint: 'center 35%',
                stock: { U: 1 },
                extraPhotos: []
            },
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/casaquinho/preto-frente.jpg',
                back: 'img/casaquinho/preto-detalhe.jpg',
                altLabel: 'DETALHE',
                focalPoint: 'center 42%',
                stock: { U: 2 },
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'macacao-duo',
        name: 'Macaquinho Duo',
        category: 'macacoes',
        categoryLabel: 'Macacões',
        price: 60.00,
        badge: 'Lançamento',
        badgeType: 'rose',
        focalPoint: 'center 65%',
        description: 'Macaquinho manga curta com recorte sofisticado, zero transparência e compressão na medida certa para valorizar suas curvas com máximo conforto.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Azul',
                hex: '#122249',
                front: 'img/macacao-duo/azul-frente.jpg',
                back: 'img/macacao-duo/azul-costas.jpg',
                stock: { P: 1, M: 2 },
                extraPhotos: []
            },
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/macacao-duo/preto-frente.jpg',
                back: 'img/macacao-duo/preto-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Marrom',
                hex: '#5C3327',
                front: 'img/macacao-duo/em-pe.jpg',
                back: 'img/macacao-duo/sentada-1.jpg',
                altLabel: 'FOTO 2',
                stock: {},
                extraPhotos: [
                    'img/macacao-duo/sentadas-2.jpg'
                ]
            },
            {
                name: '2 Macaquinhos (Preto + Marrom)',
                hex: 'linear-gradient(90deg, #171717 50%, #5C3327 50%)',
                price: 120.00,
                front: 'img/macacao-duo/em-pe.jpg',
                back: 'img/macacao-duo/sentada-1.jpg',
                altLabel: 'FOTO 2',
                stock: {},
                extraPhotos: [
                    'img/macacao-duo/sentadas-2.jpg'
                ]
            }
        ],
        extraPhotos: []
    },
    {
        id: 'macacao-longo',
        name: 'Macacão Longo Nisa',
        category: 'macacoes',
        categoryLabel: 'Macacões',
        price: 70.00,
        badge: 'Premium',
        badgeType: 'dark',
        focalPoint: 'center 62%',
        description: 'Peça única longa de modelagem escultural. Costas cavadas com caimento impecável e tecido encorpado de toque macio e alta elasticidade.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Azul',
                hex: '#122249',
                front: 'img/macacao-longo/azul-frente.jpg',
                back: 'img/macacao-longo/azul-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Marrom',
                hex: '#4A1E1B',
                front: 'img/macacao-longo/marrom-frente.jpg',
                back: 'img/macacao-longo/marrom-costas.jpg',
                stock: {},
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'conjunto-short-duplo',
        name: 'Conjunto Short Duplo',
        category: 'conjuntos',
        categoryLabel: 'Conjuntos',
        price: 60.00,
        badge: 'Mais Vendido',
        badgeType: 'dark',
        focalPoint: 'center 68%',
        description: 'Conjunto esportivo com acabamento contrastante em branco, cós anatômico que modela a cintura e top com alças cruzadas nas costas.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Azul',
                hex: '#9BB7D4',
                front: 'img/conjunto-corrida/azul-frente.jpg',
                back: 'img/conjunto-corrida/azul-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Rosa',
                hex: '#F2B8C6',
                front: 'img/conjunto-corrida/rosa-frente.jpg',
                back: null,
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/conjunto-corrida/preto-frente.jpg',
                back: null,
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Amarelo',
                hex: '#F3EA92',
                front: 'img/conjunto-corrida/amarelo-frente.jpg',
                back: 'img/conjunto-corrida/amarelo-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Marrom',
                hex: '#5C3327',
                front: 'img/conjunto-corrida/marrom-frente.jpg',
                back: 'img/conjunto-corrida/marrom-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: '2 Conjuntos (Azul + Amarelo)',
                hex: 'linear-gradient(90deg, #9BB7D4 50%, #F3EA92 50%)',
                price: 120.00,
                front: 'img/conjunto-corrida/dupla-1.jpg',
                back: 'img/conjunto-corrida/dupla-2.jpg',
                altLabel: 'FOTO 2',
                stock: {},
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'conjunto-com-bolso',
        name: 'Conjunto com Bolso Lateral',
        category: 'conjuntos',
        categoryLabel: 'Conjuntos',
        price: 50.00,
        badge: 'Novo',
        badgeType: 'rose',
        focalPoint: 'center 66%',
        description: 'Conjunto versátil composto por top de sustentação e short de cintura alta com bolso lateral funcional.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Azul',
                hex: '#122249',
                front: 'img/conjunto-com-bolso/azul-frente.jpg',
                back: 'img/conjunto-com-bolso/azul-costas.jpg',
                stock: {},
                extraPhotos: [
                    'img/short-com-bolso-lateral/frente-lateral.jpg'
                ]
            },
            {
                name: 'Bege',
                hex: '#D7C2A8',
                front: 'img/conjunto-com-bolso/bege-frente.jpg',
                back: null,
                focalPoint: 'center 50%',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/conjunto-com-bolso/preto-frente.jpg',
                back: null,
                focalPoint: 'center 50%',
                stock: { M: 1 },
                extraPhotos: []
            }
        ],
        extraPhotos: [
            'img/short-com-bolso-lateral/frente-lateral.jpg'
        ]
    },
    {
        id: 'blusa-dry-fit',
        name: 'Blusa Dry Fit Nisa',
        category: 'tops',
        categoryLabel: 'Tops & Blusas',
        price: 40.00,
        badge: 'Leveza',
        badgeType: 'rose',
        focalPoint: 'center 70%',
        description: 'Camiseta em malha Dry Fit microperfurada ultra respirável com monograma Nisa na barra. Mantém a pele fresca durante todo o treino.',
        sizes: ['P', 'M', 'G'],
        colors: [
            {
                name: 'Branca',
                hex: '#F3F2EE',
                front: 'img/blusa-dry-fit/longe.jpg',
                back: 'img/blusa-dry-fit/frente.jpg',
                altLabel: 'DETALHE',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Azul',
                hex: '#2B4A7F',
                front: 'img/blusa-dry-fit/azul-frente.jpg',
                back: null,
                focalPoint: 'center 50%',
                stock: {},
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'blusa-dry-fit-plus-size',
        name: 'Blusa Dry Fit Plus Size',
        category: 'tops',
        categoryLabel: 'Tops & Blusas',
        price: 45.00,
        badge: 'Plus Size',
        badgeType: 'rose',
        focalPoint: 'center 50%',
        description: 'Camiseta em malha Dry Fit de modelagem confortável e ampla Plus Size, ultra respirável com caimento leve e suave.',
        sizes: ['PLUS'],
        colors: [
            {
                name: 'Marrom',
                hex: '#5C3327',
                front: 'img/blusa-dry-fit/marrom-frente.jpg',
                back: null,
                focalPoint: 'center 50%',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Branca',
                hex: '#F3F2EE',
                front: 'img/blusa-dry-fit/longe.jpg',
                back: 'img/blusa-dry-fit/frente.jpg',
                altLabel: 'DETALHE',
                focalPoint: 'center 70%',
                stock: {},
                extraPhotos: []
            }
        ],
        extraPhotos: []
    },
    {
        id: 'top-frente-u',
        name: 'Top Frente Única',
        category: 'tops',
        categoryLabel: 'Tops & Blusas',
        price: 15.00,
        badge: 'Essencial',
        badgeType: 'dark',
        focalPoint: 'center 48%',
        description: 'Top frente única com decote U elegante e costas livres. Sustentação firme e bordado exclusivo Nisa no peito.',
        sizes: ['U'],
        colors: [
            {
                name: 'Preto',
                hex: '#171717',
                front: 'img/top-frente-u/preto-frente.jpg',
                back: 'img/top-frente-u/preto-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Azul',
                hex: '#163372',
                front: 'img/top-frente-u/azul-frente.jpg',
                back: 'img/top-frente-u/azul-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Marrom Claro',
                hex: '#844631',
                front: 'img/top-frente-u/marrom-claro-frente.jpg',
                back: 'img/top-frente-u/marrom-claro-costas.jpg',
                stock: {},
                extraPhotos: []
            },
            {
                name: 'Marrom Escuro',
                hex: '#5E2421',
                front: 'img/top-frente-u/marrom-escuro-frente.jpg',
                back: 'img/top-frente-u/marrom-escuro-costas.jpg',
                stock: {},
                extraPhotos: []
            }
        ],
        extraPhotos: []
    }
];

// Estado das seleções nos cards e da sacola
const cardSelections = {};
let cart = [];
let currentCategory = 'todos';
let searchQuery = '';

// Inicializa estado padrão de cada produto (priorizando a primeira cor disponível)
PRODUCTS.forEach(p => {
    const firstAvailableIdx = p.colors.findIndex(c => !isColorSoldOut(c, p.sizes));
    const initialColorIndex = firstAvailableIdx !== -1 ? firstAvailableIdx : 0;
    const firstColor = p.colors[initialColorIndex];
    const availableSizes = getAvailableSizesForColor(firstColor, p.sizes);
    const initialSize = availableSizes[0] || p.sizes[0];

    cardSelections[p.id] = {
        colorIndex: initialColorIndex,
        size: initialSize,
        view: 'front' // 'front' | 'back'
    };
});

// Helper para verificar se uma cor está totalmente esgotada
function isColorSoldOut(color, allSizes) {
    if (!color.stock) return false;
    return allSizes.every(s => (color.stock[s] || 0) <= 0);
}

// Helper para verificar se o produto inteiro está esgotado em todas as cores
function isProductSoldOut(product) {
    return product.colors.every(c => isColorSoldOut(c, product.sizes));
}

// Helper para obter tamanhos disponíveis em estoque para uma cor
function getAvailableSizesForColor(color, allSizes) {
    if (!color.stock) return allSizes;
    const inStockSizes = allSizes.filter(s => (color.stock[s] || 0) > 0);
    return inStockSizes.length > 0 ? inStockSizes : allSizes;
}

// Helper para obter texto amigável de estoque
function getStockNoticeText(color, currentSize, allSizes) {
    if (allSizes && isColorSoldOut(color, allSizes)) return 'Esgotado nesta cor';
    if (color.badgeNotice) return color.badgeNotice;
    if (color.stock && currentSize) {
        const qty = color.stock[currentSize] || 0;
        if (qty === 1) return 'Última 1 unidade disponível';
        if (qty > 1) return `${qty} unidades disponíveis`;
        return 'Tamanho esgotado nesta cor';
    }
    return '';
}

// Utilitário de Moeda (R$)
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Normaliza texto para busca (remove acentos, cedilha e diferenciação de maiúsculas/minúsculas)
function normalizeSearchText(str) {
    return (str || '')
        .toString()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

// Carregar sacola do localStorage (removendo itens que esgotaram)
function loadCart() {
    try {
        const saved = localStorage.getItem('nisa_cart_v1');
        if (saved) {
            const parsed = JSON.parse(saved);
            cart = parsed.filter(item => {
                const prod = PRODUCTS.find(p => p.id === item.productId);
                if (!prod) return false;
                const col = prod.colors.find(c => c.name === item.color);
                if (!col) return false;
                if (col.stock && (col.stock[item.size] || 0) <= 0) return false;
                return true;
            });
            if (cart.length !== parsed.length) saveCart();
        }
    } catch (e) {
        cart = [];
    }
}

function saveCart() {
    try {
        localStorage.setItem('nisa_cart_v1', JSON.stringify(cart));
    } catch (e) {
        // Ignora erro de storage privado
    }
}

// Renderizar Vitrine de Produtos
function renderCatalog() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const q = normalizeSearchText(searchQuery);
    const queryWords = q ? q.split(/\s+/).filter(Boolean) : [];

    const filtered = PRODUCTS.filter(product => {
        const matchesCat = currentCategory === 'todos' || product.category === currentCategory;
        if (queryWords.length === 0) return matchesCat;

        const searchableContent = normalizeSearchText([
            product.id.replace(/-/g, ' '),
            product.name,
            product.category,
            product.categoryLabel,
            product.description,
            product.badge,
            ...product.colors.map(c => c.name)
        ].join(' '));

        const matchesAllWords = queryWords.every(word => searchableContent.includes(word));

        // Se o cliente buscou pelo nome de uma cor específica (ex: "rosa", "amarelo", "marrom"), seleciona essa cor no card
        if (matchesAllWords) {
            const matchedColorIdx = product.colors.findIndex(c => {
                const normColor = normalizeSearchText(c.name);
                return queryWords.some(w => w.length >= 3 && normColor.includes(w));
            });
            if (matchedColorIdx !== -1) {
                cardSelections[product.id].colorIndex = matchedColorIdx;
                cardSelections[product.id].view = 'front';
            }
        }

        return matchesCat && matchesAllWords;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--details);">
                <p style="font-size: 1rem; color: var(--text-main); margin-bottom: 0.5rem;">Nenhuma peça encontrada para sua busca.</p>
                <span style="font-size: 0.82rem;">Tente outro termo ou selecione "TODOS" nos filtros acima.</span>
            </div>
        `;
        return;
    }

    // Exibe primeiro as peças com estoque disponível
    filtered.sort((a, b) => Number(isProductSoldOut(a)) - Number(isProductSoldOut(b)));

    grid.innerHTML = filtered.map(product => {
        const state = cardSelections[product.id];
        const activeColor = product.colors[state.colorIndex];
        const currentImg = state.view === 'back' && activeColor.back ? activeColor.back : activeColor.front;
        const currentPrice = activeColor.price || product.price;
        const installmentValue = formatCurrency(currentPrice / 3);

        const productSoldOut = isProductSoldOut(product);
        const colorSoldOut = isColorSoldOut(activeColor, product.sizes);

        const badgeHTML = productSoldOut
            ? `<span class="product-badge sold-out">Esgotado</span>`
            : (product.badge
                ? `<span class="product-badge ${product.badgeType === 'rose' ? 'rose' : ''}">${product.badge}</span>`
                : '');

        const swatchesHTML = product.colors.map((c, idx) => {
            const swatchSoldOut = isColorSoldOut(c, product.sizes);
            return `
            <button
                type="button"
                class="color-swatch ${idx === state.colorIndex ? 'active' : ''} ${swatchSoldOut ? 'sold-out-swatch' : ''}"
                style="background: ${c.hex};"
                title="${c.name}${swatchSoldOut ? ' (Esgotado)' : ''}"
                aria-label="Cor ${c.name}${swatchSoldOut ? ' - Esgotado' : ''}"
                onclick="selectProductColor('${product.id}', ${idx})"
            ></button>
        `;
        }).join('');

        const sizesHTML = product.sizes.map(s => {
            const hasStock = !activeColor.stock || (activeColor.stock[s] || 0) > 0;
            const isSelected = s === state.size && hasStock;
            return `
                <button
                    type="button"
                    class="size-pill ${isSelected ? 'active' : ''} ${!hasStock ? 'disabled' : ''}"
                    ${!hasStock ? 'disabled title="Esgotado nesta cor"' : ''}
                    onclick="selectProductSize('${product.id}', '${s}')"
                >${s}</button>
            `;
        }).join('');

        const stockNotice = productSoldOut ? 'Esgotado em todas as cores' : getStockNoticeText(activeColor, state.size, product.sizes);
        const secondLabel = activeColor.altLabel || 'COSTAS';

        return `
            <article class="product-card ${productSoldOut ? 'sold-out' : ''}" data-product-id="${product.id}">
                <div class="product-image-box" onclick="openProductModal('${product.id}')">
                    ${badgeHTML}
                    <img
                        src="${currentImg}"
                        alt="${product.name} - ${activeColor.name}"
                        class="main-photo"
                        id="img-${product.id}"
                        style="object-position: ${activeColor.focalPoint || product.focalPoint || 'center 62%'};"
                        loading="lazy"
                    >
                    <div class="image-actions" onclick="event.stopPropagation()">
                        <button
                            type="button"
                            class="img-action-btn ${state.view === 'back' ? 'active-view' : ''}"
                            id="flip-btn-${product.id}"
                            style="display: ${activeColor.back ? 'inline-flex' : 'none'};"
                            onclick="toggleProductView('${product.id}')"
                            title="Alternar visualização da peça"
                        >
                            <i class="ph ph-arrows-clockwise"></i>
                            <span>${state.view === 'back' ? 'FRENTE' : secondLabel}</span>
                        </button>
                        <button
                            type="button"
                            class="img-action-btn"
                            onclick="openProductModal('${product.id}')"
                            title="Ampliar e ver mais fotos"
                        >
                            <i class="ph ph-corners-out"></i>
                        </button>
                    </div>
                </div>

                <div class="product-info">
                    <span class="product-category-tag">${product.categoryLabel}</span>
                    <h3 class="product-title">${product.name}</h3>

                    <div class="product-price-block">
                        <span class="product-price" id="price-${product.id}">${formatCurrency(currentPrice)}</span>
                        <span class="product-installments" id="installments-${product.id}">ou 3x de ${installmentValue} sem juros</span>
                    </div>

                    <div class="product-option-row">
                        <div class="option-label">
                            <span>Cor</span>
                            <span class="selected-color-name" id="color-label-${product.id}">${activeColor.name}</span>
                        </div>
                        <div class="color-swatches" id="swatches-${product.id}">
                            ${swatchesHTML}
                        </div>
                    </div>

                    <div class="product-option-row">
                        <div class="option-label">
                            <span>Tamanho</span>
                        </div>
                        <div class="size-pills" id="sizes-${product.id}">
                            ${sizesHTML}
                        </div>
                        <span class="product-stock-tag" id="stock-tag-${product.id}">${stockNotice}</span>
                    </div>

                    <button type="button" class="add-to-cart-btn ${colorSoldOut ? 'sold-out-btn' : ''}" id="add-btn-${product.id}" ${colorSoldOut ? 'disabled' : ''} onclick="addProductToCart('${product.id}')">
                        <i class="ph ${colorSoldOut ? 'ph-prohibit' : 'ph-shopping-bag'}"></i>
                        <span>${colorSoldOut ? 'ESGOTADO' : 'ADICIONAR À SACOLA'}</span>
                    </button>
                </div>
            </article>
        `;
    }).join('');
}

// Trocar Cor no Card sem recarregar todo o grid
window.selectProductColor = function(productId, colorIndex) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    cardSelections[productId].colorIndex = colorIndex;
    cardSelections[productId].view = 'front';

    const activeColor = product.colors[colorIndex];
    const availableSizes = getAvailableSizesForColor(activeColor, product.sizes);

    // Se o tamanho atual não estiver disponível na nova cor, escolhe o primeiro disponível
    if (!availableSizes.includes(cardSelections[productId].size)) {
        cardSelections[productId].size = availableSizes[0] || product.sizes[0];
    }

    const currentPrice = activeColor.price || product.price;
    const imgEl = document.getElementById(`img-${productId}`);
    const labelEl = document.getElementById(`color-label-${productId}`);
    const priceEl = document.getElementById(`price-${productId}`);
    const installmentsEl = document.getElementById(`installments-${productId}`);
    const flipBtn = document.getElementById(`flip-btn-${productId}`);
    const swatchesContainer = document.getElementById(`swatches-${productId}`);
    const sizesContainer = document.getElementById(`sizes-${productId}`);
    const stockTagEl = document.getElementById(`stock-tag-${productId}`);

    if (imgEl) {
        imgEl.src = activeColor.front;
        imgEl.style.objectPosition = activeColor.focalPoint || product.focalPoint || 'center 62%';
    }
    if (labelEl) labelEl.textContent = activeColor.name;
    if (priceEl) priceEl.textContent = formatCurrency(currentPrice);
    if (installmentsEl) installmentsEl.textContent = `ou 3x de ${formatCurrency(currentPrice / 3)} sem juros`;
    if (flipBtn) {
        flipBtn.classList.remove('active-view');
        flipBtn.style.display = activeColor.back ? 'inline-flex' : 'none';
        const span = flipBtn.querySelector('span');
        if (span) span.textContent = activeColor.altLabel || 'COSTAS';
    }
    if (swatchesContainer) {
        Array.from(swatchesContainer.children).forEach((btn, idx) => {
            btn.classList.toggle('active', idx === colorIndex);
        });
    }

    if (sizesContainer) {
        sizesContainer.innerHTML = product.sizes.map(s => {
            const hasStock = !activeColor.stock || (activeColor.stock[s] || 0) > 0;
            const isSelected = s === cardSelections[productId].size && hasStock;
            return `
                <button
                    type="button"
                    class="size-pill ${isSelected ? 'active' : ''} ${!hasStock ? 'disabled' : ''}"
                    ${!hasStock ? 'disabled title="Esgotado nesta cor"' : ''}
                    onclick="selectProductSize('${product.id}', '${s}')"
                >${s}</button>
            `;
        }).join('');
    }

    if (stockTagEl) {
        const productSoldOut = isProductSoldOut(product);
        stockTagEl.textContent = productSoldOut
            ? 'Esgotado em todas as cores'
            : getStockNoticeText(activeColor, cardSelections[productId].size, product.sizes);
    }

    const addBtn = document.getElementById(`add-btn-${productId}`);
    if (addBtn) {
        const colorSoldOut = isColorSoldOut(activeColor, product.sizes);
        addBtn.disabled = colorSoldOut;
        addBtn.classList.toggle('sold-out-btn', colorSoldOut);
        addBtn.innerHTML = colorSoldOut
            ? `<i class="ph ph-prohibit"></i><span>ESGOTADO</span>`
            : `<i class="ph ph-shopping-bag"></i><span>ADICIONAR À SACOLA</span>`;
    }
};

// Alternar visualização Frente / Costas (ou Detalhe/Dupla)
window.toggleProductView = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const state = cardSelections[productId];
    const activeColor = product.colors[state.colorIndex];
    state.view = state.view === 'front' ? 'back' : 'front';

    const imgEl = document.getElementById(`img-${productId}`);
    const flipBtn = document.getElementById(`flip-btn-${productId}`);
    const secondLabel = activeColor.altLabel || 'COSTAS';

    if (imgEl) {
        imgEl.src = state.view === 'back' && activeColor.back ? activeColor.back : activeColor.front;
    }
    if (flipBtn) {
        flipBtn.classList.toggle('active-view', state.view === 'back');
        const span = flipBtn.querySelector('span');
        if (span) span.textContent = state.view === 'back' ? 'FRENTE' : secondLabel;
    }
};

// Selecionar Tamanho (P, M, G, PLUS, U)
window.selectProductSize = function(productId, size) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const state = cardSelections[productId];
    const activeColor = product.colors[state.colorIndex];

    // Se estiver sem estoque nesta cor, não seleciona
    if (activeColor.stock && (activeColor.stock[size] || 0) <= 0) return;

    state.size = size;
    const sizesContainer = document.getElementById(`sizes-${productId}`);
    if (sizesContainer) {
        Array.from(sizesContainer.children).forEach(btn => {
            btn.classList.toggle('active', btn.textContent.trim() === size);
        });
    }

    const stockTagEl = document.getElementById(`stock-tag-${productId}`);
    if (stockTagEl) {
        stockTagEl.textContent = getStockNoticeText(activeColor, size);
    }
};

// Adicionar item à Sacola
window.addProductToCart = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const state = cardSelections[productId];
    const selectedColor = product.colors[state.colorIndex];

    // Validação de estoque
    if (selectedColor.stock && (selectedColor.stock[state.size] || 0) <= 0) {
        showToast(`O tamanho ${state.size} da cor ${selectedColor.name} está esgotado!`);
        return;
    }

    const itemPrice = selectedColor.price || product.price;
    const cartKey = `${product.id}__${selectedColor.name}__${state.size}`;

    const existing = cart.find(item => item.key === cartKey);
    const maxStock = selectedColor.stock ? (selectedColor.stock[state.size] || 99) : 99;

    if (existing) {
        if (existing.qty >= maxStock) {
            showToast(`Você já atingiu o limite de estoque (${maxStock}) desta peça!`);
            return;
        }
        existing.qty += 1;
    } else {
        cart.push({
            key: cartKey,
            productId: product.id,
            name: product.name,
            color: selectedColor.name,
            size: state.size,
            price: itemPrice,
            image: selectedColor.front,
            maxStock: maxStock,
            qty: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast(`${product.name} (${selectedColor.name} - ${state.size}) adicionado à sacola!`);

    // Pequena animação no contador da sacola
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.classList.add('bump');
        setTimeout(() => badge.classList.remove('bump'), 300);
    }
};

// Atualizar Quantidade ou Remover da Sacola
window.changeCartItemQty = function(key, delta) {
    const index = cart.findIndex(item => item.key === key);
    if (index === -1) return;

    if (delta > 0 && cart[index].maxStock && cart[index].qty >= cart[index].maxStock) {
        showToast(`Limite de estoque atingido (${cart[index].maxStock} unid.)`);
        return;
    }

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
};

window.removeCartItem = function(key) {
    cart = cart.filter(item => item.key !== key);
    saveCart();
    updateCartUI();
};

// Renderizar Interface da Sacola Lateral
function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    const headerCountEl = document.getElementById('cart-header-count');
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const footerEl = document.getElementById('cart-footer');

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (countEl) countEl.textContent = totalItems;
    if (headerCountEl) headerCountEl.textContent = `(${totalItems})`;
    if (subtotalEl) subtotalEl.textContent = formatCurrency(totalPrice);

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <i class="ph ph-shopping-bag-open"></i>
                <p>Sua sacola está vazia</p>
                <span>Escolha suas peças favoritas na vitrine para adicioná-las aqui.</span>
            </div>
        `;
        if (footerEl) footerEl.style.display = 'none';
        return;
    }

    if (footerEl) footerEl.style.display = 'block';

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-meta">Cor: <strong>${item.color}</strong> &middot; Tam: <strong>${item.size}</strong></p>
                <p class="cart-item-price">${formatCurrency(item.price * item.qty)}</p>
                <div class="cart-item-controls">
                    <div class="qty-selector">
                        <button type="button" class="qty-btn" onclick="changeCartItemQty('${item.key}', -1)">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button type="button" class="qty-btn" onclick="changeCartItemQty('${item.key}', 1)">+</button>
                    </div>
                    <button type="button" class="remove-item-btn" onclick="removeCartItem('${item.key}')" title="Remover peça">
                        <i class="ph ph-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Abrir / Fechar Sacola
function openCart() {
    document.getElementById('cart-overlay')?.classList.add('open');
    document.getElementById('cart-drawer')?.classList.add('open');
}

function closeCart() {
    document.getElementById('cart-overlay')?.classList.remove('open');
    document.getElementById('cart-drawer')?.classList.remove('open');
}

// Modal de Galeria / Visualização Ampliada do Produto
window.openProductModal = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const state = cardSelections[productId];
    const activeColor = product.colors[state.colorIndex];

    // Reúne todas as fotos da cor atual + fotos extras específicas da cor (ou gerais do produto)
    const allPhotos = [activeColor.front];
    if (activeColor.back && !allPhotos.includes(activeColor.back)) {
        allPhotos.push(activeColor.back);
    }
    const colorExtras = Array.isArray(activeColor.extraPhotos) ? activeColor.extraPhotos : (product.extraPhotos || []);
    colorExtras.forEach(p => {
        if (!allPhotos.includes(p)) allPhotos.push(p);
    });

    const modalContent = document.getElementById('modal-content');
    const modalOverlay = document.getElementById('product-modal-overlay');
    if (!modalContent || !modalOverlay) return;

    const thumbsHTML = allPhotos.map((src, i) => `
        <img
            src="${src}"
            alt="Miniatura ${i + 1}"
            class="modal-thumb ${i === 0 ? 'active' : ''}"
            onclick="switchModalMainPhoto(this, '${src}')"
        >
    `).join('');

    const currentPrice = activeColor.price || product.price;

    const swatchesHTML = product.colors.map((c, idx) => {
        const swatchSoldOut = isColorSoldOut(c, product.sizes);
        return `
        <button
            type="button"
            class="color-swatch ${idx === state.colorIndex ? 'active' : ''} ${swatchSoldOut ? 'sold-out-swatch' : ''}"
            style="background: ${c.hex};"
            title="${c.name}${swatchSoldOut ? ' (Esgotado)' : ''}"
            onclick="selectProductColor('${product.id}', ${idx}); openProductModal('${product.id}')"
        ></button>
    `;
    }).join('');

    const sizesHTML = product.sizes.map(s => {
        const hasStock = !activeColor.stock || (activeColor.stock[s] || 0) > 0;
        const isSelected = s === state.size && hasStock;
        return `
            <button
                type="button"
                class="size-pill ${isSelected ? 'active' : ''} ${!hasStock ? 'disabled' : ''}"
                ${!hasStock ? 'disabled title="Esgotado nesta cor"' : ''}
                onclick="selectProductSize('${product.id}', '${s}'); openProductModal('${product.id}')"
            >${s}</button>
        `;
    }).join('');

    const productSoldOut = isProductSoldOut(product);
    const colorSoldOut = isColorSoldOut(activeColor, product.sizes);
    const stockNotice = productSoldOut ? 'Esgotado em todas as cores' : getStockNoticeText(activeColor, state.size, product.sizes);

    modalContent.innerHTML = `
        <div class="modal-gallery">
            <div class="modal-main-img-wrap">
                <img src="${allPhotos[0]}" alt="${product.name}" id="modal-main-img" style="object-position: ${activeColor.focalPoint || product.focalPoint || 'center 62%'};">
            </div>
            <div class="modal-thumbs">
                ${thumbsHTML}
            </div>
        </div>
        <div class="modal-details">
            <span class="product-category-tag">${product.categoryLabel}</span>
            <h2 class="product-title" style="font-size: 1.7rem; margin-bottom: 0.6rem;">${product.name}</h2>
            <div class="product-price-block">
                <span class="product-price" style="font-size: 1.4rem;">${formatCurrency(currentPrice)}</span>
                <span class="product-installments">ou 3x de ${formatCurrency(currentPrice / 3)} sem juros</span>
            </div>
            <p class="modal-desc">${product.description}</p>

            <div class="product-option-row">
                <div class="option-label">
                    <span>Cor selecionada</span>
                    <span class="selected-color-name">${activeColor.name}</span>
                </div>
                <div class="color-swatches">
                    ${swatchesHTML}
                </div>
            </div>

            <div class="product-option-row" style="margin-bottom: 1.6rem;">
                <div class="option-label">
                    <span>Tamanho</span>
                </div>
                <div class="size-pills">
                    ${sizesHTML}
                </div>
                <span class="product-stock-tag">${stockNotice}</span>
            </div>

            <button type="button" class="add-to-cart-btn ${colorSoldOut ? 'sold-out-btn' : ''}" ${colorSoldOut ? 'disabled' : ''} onclick="addProductToCart('${product.id}'); closeProductModal(); openCart();">
                <i class="ph ${colorSoldOut ? 'ph-prohibit' : 'ph-shopping-bag'}"></i>
                <span>${colorSoldOut ? 'PRODUTO ESGOTADO' : 'ADICIONAR E VER SACOLA'}</span>
            </button>
        </div>
    `;

    modalOverlay.classList.add('open');
};

window.switchModalMainPhoto = function(thumbEl, src) {
    const mainImg = document.getElementById('modal-main-img');
    if (mainImg) mainImg.src = src;
    document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
};

window.closeProductModal = function() {
    document.getElementById('product-modal-overlay')?.classList.remove('open');
};

// Toast de feedback
let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2800);
}

// Inicialização de Eventos
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderCatalog();
    updateCartUI();

    // Eventos dos Filtros de Categoria
    document.querySelectorAll('.filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-category') || 'todos';
            renderCatalog();
        });
    });

    // Clique nos Cards de "Coleções em Destaque" filtra automaticamente a vitrine abaixo
    document.querySelectorAll('.category-card[data-filter-cat]').forEach(card => {
        card.addEventListener('click', () => {
            const targetCat = card.getAttribute('data-filter-cat');
            if (!targetCat) return;
            currentCategory = targetCat;
            document.querySelectorAll('.filter-pill').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-category') === targetCat);
            });
            renderCatalog();
        });
    });

    // Eventos da Sacola
    document.getElementById('cart-open-btn')?.addEventListener('click', openCart);
    document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
    document.getElementById('cart-overlay')?.addEventListener('click', closeCart);

    // Eventos do Modal
    document.getElementById('modal-close-btn')?.addEventListener('click', closeProductModal);
    document.getElementById('product-modal-overlay')?.addEventListener('click', (e) => {
        if (e.target.id === 'product-modal-overlay') closeProductModal();
    });

    // Barra de Busca
    const searchBar = document.getElementById('search-bar');
    const searchInput = document.getElementById('search-input');
    document.getElementById('search-toggle-btn')?.addEventListener('click', () => {
        searchBar?.classList.toggle('open');
        if (searchBar?.classList.contains('open')) {
            searchInput?.focus();
        }
    });
    document.getElementById('search-close-btn')?.addEventListener('click', () => {
        searchBar?.classList.remove('open');
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        renderCatalog();
    });
    searchInput?.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        // Ao digitar na busca, ativa automaticamente a visão "TODOS" para não ocultar resultados de outras categorias
        if (searchQuery.trim().length > 0 && currentCategory !== 'todos') {
            currentCategory = 'todos';
            document.querySelectorAll('.filter-pill').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-category') === 'todos');
            });
        }
        renderCatalog();
        const catalogSection = document.getElementById('produtos');
        if (searchQuery.length === 1 && catalogSection) {
            catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    // Botão de Finalizar Pedido via WhatsApp
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
        if (!cart || cart.length === 0) {
            showToast('Sua sacola está vazia!');
            return;
        }

        const nameInput = document.getElementById('customer-name');
        const customerName = nameInput?.value.trim() || 'Cliente';
        const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

        const itemsList = cart.map(item => {
            return `• ${item.qty}x ${item.name} (${item.color}, Tam: ${item.size}) - ${formatCurrency(item.price * item.qty)}`;
        }).join('\n');

        const message = `Olá, Nisa Moda Fitness! 🤍\n` +
            `Gostaria de finalizar meu pedido pelo site:\n\n` +
            `🛍️ *ITENS DO PEDIDO:*\n${itemsList}\n\n` +
            `💰 *Total:* ${formatCurrency(total)}\n` +
            `👤 *Cliente:* ${customerName}\n\n` +
            `Como posso prosseguir com o pagamento e envio?`;

        const phone = '5579999873947';
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        showToast('Redirecionando para o WhatsApp da Nisa...');
        window.open(url, '_blank');
    });

    // Slideshow rotativo da Nova Coleção na Capa (Desktop: 2 fotos lado a lado | Mobile: 1 foto por vez)
    const HERO_SLIDES = [
        { src: 'img/conjunto-3-pecas/off-white-frente.jpg', label: 'Conjunto 3 Peças · Off White', productId: 'conjunto-3-pecas', colorIdx: 0, pos: 'center 22%' },
        { src: 'img/conjunto-flare/terracota-frente.jpg', label: 'Conjunto Flare · Terracota', productId: 'conjunto-flare', colorIdx: 1, pos: 'center 22%' },
        { src: 'img/conjunto-body/marsala-frente.jpg', label: 'Conjunto Body · Marsala', productId: 'conjunto-body', colorIdx: 0, pos: 'center 22%' },
        { src: 'img/conjunto-calca/azul-frente.jpg', label: 'Conjunto Calça · Azul Bebê', productId: 'conjunto-calca', colorIdx: 3, pos: 'center 22%' },
        { src: 'img/casaquinho/preto-frente.jpg', label: 'Casaquinho Nisa · Preto', productId: 'casaquinho-nisa', colorIdx: 1, pos: 'center 20%' },
        { src: 'img/conjunto-calca/rosa-frente.jpg', label: 'Conjunto Calça · Rosa', productId: 'conjunto-calca', colorIdx: 0, pos: 'center 22%' },
        { src: 'img/conjunto-flare/azul-frente.jpg', label: 'Conjunto Flare · Azul', productId: 'conjunto-flare', colorIdx: 2, pos: 'center 22%' },
        { src: 'img/conjunto-3-pecas/preto-frente.jpg', label: 'Conjunto 3 Peças · Preto', productId: 'conjunto-3-pecas', colorIdx: 1, pos: 'center 22%' },
        { src: 'img/conjunto-calca/marrom-frente.jpg', label: 'Conjunto Calça · Marrom', productId: 'conjunto-calca', colorIdx: 1, pos: 'center 22%' },
        { src: 'img/casaquinho/off-white-frente.jpg', label: 'Casaquinho Nisa · Branco', productId: 'casaquinho-nisa', colorIdx: 0, pos: 'center 25%' },
        { src: 'img/conjunto-body/preto-frente.jpg', label: 'Conjunto Body · Preto', productId: 'conjunto-body', colorIdx: 1, pos: 'center 22%' },
        { src: 'img/conjunto-calca/acai-frente.jpg', label: 'Conjunto Calça · Roxo', productId: 'conjunto-calca', colorIdx: 2, pos: 'center 22%' },
        { src: 'img/conjunto-flare/preto-frente.jpg', label: 'Conjunto Flare · Preto', productId: 'conjunto-flare', colorIdx: 0, pos: 'center 22%' }
    ];

    const heroSlideshow = document.getElementById('hero-slideshow');
    const slot1 = document.getElementById('hero-slot-1');
    const slot2 = document.getElementById('hero-slot-2');
    const heroCounter = document.getElementById('hero-slide-counter');
    const heroPrevBtn = document.getElementById('hero-prev-btn');
    const heroNextBtn = document.getElementById('hero-next-btn');

    if (heroSlideshow && slot1 && HERO_SLIDES.length > 0) {
        let heroIndex = 0;
        let heroTimer = null;

        const updateSlot = (slotEl, slide) => {
            if (!slotEl || !slide) return;
            const imgs = slotEl.querySelectorAll('.hero-slide-img');
            const caption = slotEl.querySelector('.hero-slide-caption');
            const currentImg = imgs[0].classList.contains('active') ? imgs[0] : imgs[1];
            const nextImg = currentImg === imgs[0] ? imgs[1] : imgs[0];

            nextImg.src = slide.src;
            nextImg.alt = slide.label;
            nextImg.style.objectPosition = slide.pos || 'center 22%';
            nextImg.classList.add('active');
            currentImg.classList.remove('active');

            if (caption) caption.textContent = slide.label;
            slotEl.dataset.productId = slide.productId;
            slotEl.dataset.colorIdx = slide.colorIdx;
        };

        const renderHeroIndex = (idx) => {
            heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
            const slide1 = HERO_SLIDES[heroIndex];
            const slide2 = HERO_SLIDES[(heroIndex + 1) % HERO_SLIDES.length];
            updateSlot(slot1, slide1);
            updateSlot(slot2, slide2);
            if (heroCounter) {
                const num = String(heroIndex + 1).padStart(2, '0');
                const total = String(HERO_SLIDES.length).padStart(2, '0');
                heroCounter.textContent = `${num} / ${total}`;
            }
        };

        const openSlotProduct = (slotEl) => {
            const productId = slotEl?.dataset.productId;
            const colorIdx = Number(slotEl?.dataset.colorIdx);
            if (productId) {
                if (!Number.isNaN(colorIdx)) selectProductColor(productId, colorIdx);
                openProductModal(productId);
            }
        };

        const startAutoplay = () => {
            clearInterval(heroTimer);
            heroTimer = setInterval(() => renderHeroIndex(heroIndex + 1), 3800);
        };

        const stopAutoplay = () => clearInterval(heroTimer);

        // Inicializa dados dos slots
        slot1.dataset.productId = HERO_SLIDES[0].productId;
        slot1.dataset.colorIdx = HERO_SLIDES[0].colorIdx;
        if (slot2) {
            slot2.dataset.productId = HERO_SLIDES[1].productId;
            slot2.dataset.colorIdx = HERO_SLIDES[1].colorIdx;
        }

        [slot1, slot2].forEach(slot => {
            if (!slot) return;
            slot.addEventListener('click', () => openSlotProduct(slot));
            slot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSlotProduct(slot);
                }
            });
        });

        heroPrevBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            renderHeroIndex(heroIndex - 1);
            startAutoplay();
        });

        heroNextBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            renderHeroIndex(heroIndex + 1);
            startAutoplay();
        });

        heroSlideshow.addEventListener('mouseenter', stopAutoplay);
        heroSlideshow.addEventListener('mouseleave', startAutoplay);

        // Suporte a arrastar (swipe) no celular
        let touchStartX = 0;
        heroSlideshow.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].clientX;
            stopAutoplay();
        }, { passive: true });
        heroSlideshow.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(deltaX) > 40) {
                renderHeroIndex(deltaX < 0 ? heroIndex + 1 : heroIndex - 1);
            }
            startAutoplay();
        }, { passive: true });

        startAutoplay();
    }
});
