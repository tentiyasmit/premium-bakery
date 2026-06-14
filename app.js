// L'Étoile Dorée - Premium Bakery Application Logic

// --- Global App State ---
const state = {
    cart: [],
    products: [
        {
            id: 'bread-sourdough',
            name: 'Artisanal Sourdough Loaf',
            category: 'breads',
            price: 8.50,
            description: 'Naturally leavened for 72 hours, baked on stone. Thick dark crust with a soft, airy, wild-crumb interior.',
            img: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=800&auto=format&fit=crop',
            options: ['Whole Loaf', 'Sliced']
        },
        {
            id: 'bread-focaccia',
            name: 'Rosemary Sea Salt Focaccia',
            category: 'breads',
            price: 9.50,
            description: 'Extra virgin olive oil-drenched dough topped with fresh garden rosemary and hand-harvested Maldon sea salt flakes.',
            img: 'images/focaccia.png',
            options: ['Standard Loaf', 'Serve with Balsamic & Olive Oil (+ $3.00)']
        },
        {
            id: 'bread-brioche',
            name: 'Heritage Brioche Feuilletée',
            category: 'breads',
            price: 12.00,
            description: 'Rich, golden laminated French brioche bread, baked with organic butter and sprinkled with pearl sugar.',
            img: 'images/brioche.png',
            options: ['Whole Loaf', 'Individual Portions (Box of 4) (+ $10.00)']
        },
        {
            id: 'pastry-croissant',
            name: 'Signature Golden Croissant',
            category: 'pastries',
            price: 4.50,
            description: 'Hand-laminated with premium Charentes-Poitou French butter. 81 flaky, melt-in-your-mouth layers.',
            img: 'https://images.unsplash.com/photo-1530610476181-d83430964d5b?w=800&auto=format&fit=crop',
            options: ['Freshly Baked (Room Temp)', 'Served Warm']
        },
        {
            id: 'pastry-pain-choc',
            name: 'Double Chocolate Pain au Chocolat',
            category: 'pastries',
            price: 5.20,
            description: 'Buttery flaky pastry filled with two baton bars of luxury Valrhona 64% dark Belgian chocolate.',
            img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop',
            options: ['Freshly Baked (Room Temp)', 'Served Warm']
        },
        {
            id: 'pastry-macarons',
            name: 'Luxury Macaron Gift Box',
            category: 'pastries',
            price: 28.00,
            description: 'Curated selection of 8 French macarons: Salted Caramel, Pistachio, Madagascar Vanilla, and Raspberry Gold.',
            img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&auto=format&fit=crop',
            options: ['Signature Mix', 'Fruity Selection', 'Chocolate & Caramel Only']
        },
        {
            id: 'pastry-tart',
            name: 'Gourmet Raspberry Pistachio Tart',
            category: 'pastries',
            price: 7.50,
            description: 'Sweet pastry shell filled with pistachio frangipane, topped with fresh organic raspberries and gold dust.',
            img: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=800&auto=format&fit=crop',
            options: ['Single Serving', 'Box of Four (+ $20.00)']
        },
        {
            id: 'pastry-paris-brest',
            name: 'Hazelnut Praline Paris-Brest',
            category: 'pastries',
            price: 9.80,
            description: 'Crispy ring of choux pastry filled with a luxurious, velvety hazelnut praline mousseline cream and topped with toasted almond flakes.',
            img: 'images/paris_brest.png',
            options: ['Single Serving', 'Deluxe Sharing Box of 2 (+ $9.00)']
        },
        {
            id: 'pastry-eclair',
            name: 'Madagascar Vanilla & Pecan Éclair',
            category: 'pastries',
            price: 7.20,
            description: 'Classic French choux pastry filled with premium Madagascar vanilla bean pastry cream, glazed with caramel and topped with candied pecans.',
            img: 'images/eclair.png',
            options: ['Single Serving', 'Trio Selection (+ $14.00)']
        },
        {
            id: 'cake-royal-gold',
            name: 'Royal Gold Anniversary Cake',
            category: 'cakes',
            price: 85.00,
            description: 'Rich dark chocolate cake layered with hazelnut praline and finished with black satin chocolate mirror glaze and 24K gold leaf.',
            img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop',
            options: ['6" Serves 8-10', '8" Serves 12-16 (+ $30.00)', 'Gluten-Free 6"']
        },
        {
            id: 'cake-pistachio-rose',
            name: 'Pistachio Cardamom Rose Cake',
            category: 'cakes',
            price: 78.00,
            description: 'Exquisite pistachio cake layers infused with cardamom syrup, coated in soft rosewater buttercream and adorned with dried rose petals.',
            img: 'images/pistachio_rose.png',
            options: ['6" Serves 8-10', '8" Serves 12-16 (+ $35.00)', 'Gluten-Free 6"']
        },
        {
            id: 'cake-black-forest',
            name: 'Deconstructed Black Forest Gateau',
            category: 'cakes',
            price: 82.00,
            description: 'Modern take on the German classic. Intense Belgian chocolate cake, Kirsch-infused cherries, silky white chocolate mousse, and dark chocolate shavings.',
            img: 'images/black_forest.png',
            options: ['6" Serves 8-10', '8" Serves 12-16 (+ $38.00)']
        }
    ],
    cakeBuilder: {
        currentStep: 1,
        maxSteps: 4,
        basePrice: 65.00,
        selections: {
            size: { id: 'size-1', name: '1 Tier (Serves 12)', price: 0, tiers: 1 },
            flavor: { id: 'flavor-vanilla', name: 'Organic Madagascar Vanilla', price: 0, color: '#FAF6F0' },
            frosting: { id: 'frosting-swiss', name: 'Swiss Meringue Buttercream', price: 0, style: 'swiss' },
            topping: { id: 'topping-none', name: 'None', price: 0, item: 'none' }
        }
    }
};

// --- DOM elements cache ---
let header, cartCount, cartTotalEl, cartItemsEl, cartDrawer, drawerOverlay, toastContainer;
let menuGrid, tabButtons;
let modalOverlay, reservationForm;

// --- Initialize App ---
document.addEventListener('DOMContentLoaded', () => {
    // Cache UI elements
    header = document.querySelector('header');
    cartCount = document.querySelector('.cart-count');
    cartTotalEl = document.querySelector('.cart-summary-total');
    cartItemsEl = document.querySelector('.cart-drawer-body');
    cartDrawer = document.getElementById('cartDrawer');
    drawerOverlay = document.getElementById('drawerOverlay');
    toastContainer = document.getElementById('toastContainer');
    menuGrid = document.getElementById('menuGrid');
    tabButtons = document.querySelectorAll('.tab-btn');
    modalOverlay = document.getElementById('modalOverlay');
    reservationForm = document.getElementById('reservationForm');
    
    // Attach Event Listeners
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Cart Events
    document.querySelector('.cart-icon-btn').addEventListener('click', toggleCartDrawer);
    document.querySelector('.btn-close-cart').addEventListener('click', toggleCartDrawer);
    drawerOverlay.addEventListener('click', toggleCartDrawer);
    document.getElementById('btnCheckout').addEventListener('click', openCheckout);
    
    // Menu Events
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderMenu(e.target.dataset.category);
        });
    });
    
    // Cake Builder Event Listeners
    initCakeBuilder();
    
    // Reservation Form Submit
    if (reservationForm) {
        reservationForm.addEventListener('submit', handleReservationSubmit);
    }
    
    // Modal Close
    document.querySelector('.btn-modal-close').addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });
    
    // Initial renders
    renderMenu('all');
    updateCartUI();
});

// --- Scroll Effect ---
function handleHeaderScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// --- Menu Rendering ---
function renderMenu(category) {
    if (!menuGrid) return;
    
    const filteredProducts = category === 'all' 
        ? state.products 
        : state.products.filter(p => p.category === category);
        
    menuGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div class="menu-card-img-wrap">
                <img class="menu-card-img" src="${product.img}" alt="${product.name}" onerror="this.onerror=null;this.src='';this.parentElement.classList.add('img-fallback');this.style.display='none';">
                <span class="menu-card-tag">${product.category}</span>
            </div>
            <div class="menu-card-body">
                <div class="menu-card-header">
                    <h3 class="menu-card-title">${product.name}</h3>
                    <span class="menu-card-price">$${product.price.toFixed(2)}</span>
                </div>
                <p class="menu-card-desc">${product.description}</p>
                <div class="menu-card-options">
                    <label class="option-group-label" for="opt-${product.id}">Select Option</label>
                    <select class="option-selector" id="opt-${product.id}">
                        ${product.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                    </select>
                </div>
                <div class="menu-card-footer">
                    <button class="btn-add-cart" onclick="addProductToCart('${product.id}')">
                        <span class="logo-icon" style="font-size: 1rem; color: inherit;">✦</span> Add To Cart
                    </button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// --- Cart System ---
window.addProductToCart = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const optionSelector = document.getElementById(`opt-${product.id}`);
    const selectedOption = optionSelector ? optionSelector.value : product.options[0];
    
    // Check option price modifier dynamically (e.g. Box of Four, 8" cake)
    let priceModifier = 0;
    const priceMatch = selectedOption.match(/\+\s*\$\s*(\d+(?:\.\d{2})?)/);
    if (priceMatch) {
        priceModifier = parseFloat(priceMatch[1]);
    }
    
    const finalPrice = product.price + priceModifier;
    
    // Check if duplicate is in cart (matching same product & option)
    const existingItem = state.cart.find(item => item.id === product.id && item.customization === selectedOption);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            cartItemId: Date.now().toString(),
            id: product.id,
            name: product.name,
            price: finalPrice,
            customization: selectedOption,
            img: product.img,
            quantity: 1
        });
    }
    
    showToast(`Added ${product.name} (${selectedOption}) to cart`);
    updateCartUI();
};

function toggleCartDrawer() {
    cartDrawer.classList.toggle('open');
    drawerOverlay.classList.toggle('active');
}

function updateCartUI() {
    // Update count indicator
    const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalQty;
    
    // Update Cart Drawer lists
    if (state.cart.length === 0) {
        cartItemsEl.innerHTML = '<div class="cart-empty-message">Your pastry bag is empty.</div>';
        cartTotalEl.textContent = '$0.00';
    } else {
        cartItemsEl.innerHTML = '';
        let total = 0;
        
        state.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <img class="cart-item-img" src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-customization">${item.customization}</span>
                    <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty('${item.cartItemId}', -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty('${item.cartItemId}', 1)">+</button>
                    </div>
                </div>
                <button class="btn-remove-item" onclick="removeCartItem('${item.cartItemId}')">✕</button>
            `;
            cartItemsEl.appendChild(itemDiv);
        });
        
        cartTotalEl.textContent = `$${total.toFixed(2)}`;
    }
}

window.changeQty = function(cartItemId, delta) {
    const item = state.cart.find(i => i.cartItemId === cartItemId);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeCartItem(cartItemId);
    } else {
        updateCartUI();
    }
};

window.removeCartItem = function(cartItemId) {
    state.cart = state.cart.filter(item => item.cartItemId !== cartItemId);
    updateCartUI();
};

function handleCheckout() {
    // now handled by full checkout page
    openCheckout();
}

// --- Custom Cake Builder ---
function initCakeBuilder() {
    const stepCards = document.querySelectorAll('.step-option-card');
    const prevBtn = document.querySelector('.btn-builder-nav.prev');
    const nextBtn = document.querySelector('.btn-builder-nav.next');
    
    // Click Option Card
    stepCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const selectedCard = e.currentTarget;
            const category = selectedCard.dataset.category;
            const id = selectedCard.dataset.id;
            const name = selectedCard.querySelector('.option-name').textContent;
            const price = parseFloat(selectedCard.dataset.price || 0);
            
            // Set option parameters
            if (category === 'size') {
                state.cakeBuilder.selections.size = { id, name, price, tiers: parseInt(selectedCard.dataset.tiers) };
            } else if (category === 'flavor') {
                state.cakeBuilder.selections.flavor = { id, name, price, color: selectedCard.dataset.color };
            } else if (category === 'frosting') {
                state.cakeBuilder.selections.frosting = { id, name, price, style: selectedCard.dataset.style };
            } else if (category === 'topping') {
                state.cakeBuilder.selections.topping = { id, name, price, item: selectedCard.dataset.item };
            }
            
            // Highlight card
            document.querySelectorAll(`.step-option-card[data-category="${category}"]`).forEach(c => c.classList.remove('selected'));
            selectedCard.classList.add('selected');
            
            // Update preview and price
            updateCakePreview();
            calculateCakePrice();
        });
    });
    
    // Next Button Click
    nextBtn.addEventListener('click', () => {
        const step = state.cakeBuilder.currentStep;
        if (step < state.cakeBuilder.maxSteps) {
            goToBuilderStep(step + 1);
        } else {
            // Step 4 "Finish & Add to Cart"
            addCustomCakeToCart();
        }
    });
    
    // Prev Button Click
    prevBtn.addEventListener('click', () => {
        const step = state.cakeBuilder.currentStep;
        if (step > 1) {
            goToBuilderStep(step - 1);
        }
    });
    
    // Set initial step and preview
    goToBuilderStep(1);
    updateCakePreview();
    calculateCakePrice();
}

function goToBuilderStep(stepNum) {
    state.cakeBuilder.currentStep = stepNum;
    
    // Update active content block
    document.querySelectorAll('.builder-step-content').forEach((block, idx) => {
        if (idx + 1 === stepNum) {
            block.classList.add('active');
        } else {
            block.classList.remove('active');
        }
    });
    
    // Update step dots
    document.querySelectorAll('.step-node').forEach((node, idx) => {
        const nodeNum = idx + 1;
        node.className = 'step-node';
        if (nodeNum === stepNum) {
            node.classList.add('active');
        } else if (nodeNum < stepNum) {
            node.classList.add('completed');
            node.innerHTML = '✓';
        } else {
            node.textContent = nodeNum;
        }
    });
    
    // Toggle Nav Buttons
    const prevBtn = document.querySelector('.btn-builder-nav.prev');
    const nextBtn = document.querySelector('.btn-builder-nav.next');
    
    prevBtn.style.visibility = stepNum === 1 ? 'hidden' : 'visible';
    
    if (stepNum === state.cakeBuilder.maxSteps) {
        nextBtn.textContent = 'Add Custom Cake';
    } else {
        nextBtn.textContent = 'Next';
    }
}

function calculateCakePrice() {
    let total = state.cakeBuilder.basePrice;
    
    Object.values(state.cakeBuilder.selections).forEach(sel => {
        total += sel.price;
    });
    
    document.querySelector('.builder-total-price').textContent = `$${total.toFixed(2)}`;
    return total;
}

function updateCakePreview() {
    const s = state.cakeBuilder.selections;
    
    // Tier visibility (Size)
    const bottomTier = document.getElementById('bottomTier');
    const middleTier = document.getElementById('middleTier');
    const topTier = document.getElementById('topTier');
    
    // Reset classes
    bottomTier.className = 'cake-layer-visual bottom-tier';
    middleTier.className = 'cake-layer-visual middle-tier';
    topTier.className = 'cake-layer-visual top-tier';
    
    if (s.size.tiers >= 1) {
        bottomTier.classList.add('active');
    }
    if (s.size.tiers >= 2) {
        middleTier.classList.add('active');
    }
    if (s.size.tiers >= 3) {
        topTier.classList.add('active');
    }
    
    // Flavor frosting colors
    const cakeTiers = [bottomTier, middleTier, topTier];
    cakeTiers.forEach(tier => {
        tier.style.backgroundColor = s.flavor.color;
    });
    
    // Frosting Drips coloring/style
    const drips = document.querySelectorAll('.drip');
    drips.forEach(drip => {
        if (s.frosting.style === 'ganache') {
            drip.style.backgroundColor = '#2C1E14'; // dark chocolate drip
            drip.style.height = '20px';
        } else if (s.frosting.style === 'lambeth') {
            drip.style.backgroundColor = '#FAF6F0'; // white piping
            drip.style.height = '8px';
        } else {
            // swiss standard
            drip.style.backgroundColor = 'rgba(255,255,255,0.7)';
            drip.style.height = '12px';
        }
    });
    
    // Piping Dots
    const pipingDots = document.querySelectorAll('.pipe-dot');
    pipingDots.forEach(dot => {
        if (s.frosting.style === 'lambeth') {
            dot.style.display = 'block';
            dot.style.backgroundColor = '#D4AF37'; // Golden piping star dots
        } else if (s.frosting.style === 'swiss') {
            dot.style.display = 'block';
            dot.style.backgroundColor = '#fff';
        } else {
            // chocolate ganache - hide dots, it's smooth
            dot.style.display = 'none';
        }
    });
    
    // Toppings
    const toppingVisual = document.getElementById('cakeToppingVisual');
    toppingVisual.className = 'cake-topping-visual';
    
    if (s.topping.item !== 'none') {
        toppingVisual.classList.add('active');
        
        let emoji = '🍓'; // Default berries
        if (s.topping.item === 'flowers') emoji = '🌸';
        if (s.topping.item === 'gold') emoji = '✨';
        
        toppingVisual.innerHTML = `<span class="berry-icon">${emoji} ${emoji} ${emoji}</span>`;
        
        // Adjust topping vertical height based on tier count
        if (s.size.tiers === 3) {
            toppingVisual.style.bottom = '220px';
        } else if (s.size.tiers === 2) {
            toppingVisual.style.bottom = '150px';
        } else {
            toppingVisual.style.bottom = '80px';
        }
    }
    
    // Speckles (Gold leaf)
    const speckContainers = document.querySelectorAll('.gold-leaf-specks');
    speckContainers.forEach(container => {
        container.innerHTML = '';
        if (s.topping.item === 'gold') {
            // Add particles
            for(let i = 0; i < 8; i++) {
                const speck = document.createElement('div');
                speck.className = 'gold-speck';
                speck.style.top = `${Math.random() * 80}%`;
                speck.style.left = `${Math.random() * 90}%`;
                speck.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random()})`;
                container.appendChild(speck);
            }
        }
    });
}

function addCustomCakeToCart() {
    const s = state.cakeBuilder.selections;
    const finalPrice = calculateCakePrice();
    const configStr = `${s.size.name}, ${s.flavor.name}, ${s.frosting.name}, Topping: ${s.topping.name}`;
    
    state.cart.push({
        cartItemId: Date.now().toString(),
        id: 'custom-builder-cake',
        name: 'Gourmet Custom Bespoke Cake',
        price: finalPrice,
        customization: configStr,
        img: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?q=80&w=800',
        quantity: 1
    });
    
    showToast("Added your Custom Bespoke Cake to cart");
    updateCartUI();
    toggleCartDrawer();
    
    // Reset builder step back to 1
    goToBuilderStep(1);
}

// --- Reservation Handling ---
function handleReservationSubmit(e) {
    e.preventDefault();
    
    const workshopSelect = document.getElementById('bookingWorkshop');
    const selectedWorkshop = workshopSelect.options[workshopSelect.selectedIndex].text;
    const nameVal = document.getElementById('bookingName').value;
    const dateVal = document.getElementById('bookingDate').value;
    const timeVal = document.getElementById('bookingTime').value;
    
    // Show premium reservation success modal
    const modalIcon = document.querySelector('.modal-icon');
    const modalTitle = document.querySelector('.modal-title');
    const modalDesc = document.querySelector('.modal-desc');
    
    modalIcon.innerHTML = '🎟️';
    modalTitle.textContent = "Bespoke Seat Reserved";
    modalDesc.innerHTML = `Welcome to the Guild, <strong>${nameVal}</strong>. Your placement for <strong>${selectedWorkshop}</strong> on <strong>${dateVal}</strong> at <strong>${timeVal}</strong> is successfully secured.<br><br>An confirmation folder and guide has been dispatched to your email. We look forward to host you at our baker's bench.`;
    
    modalOverlay.classList.add('active');
    
    // Clear form
    reservationForm.reset();
}

// --- Toast System ---
function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span style="color: var(--color-gold); font-size: 1.1rem;">✦</span>
        <span>${msg}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger transition
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 10);
    
    // Fade out and delete
    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3500);
}

// =============================================
// --- Full Checkout Page Logic ---
// =============================================

const COUPONS = {
    'GOLD20':    { type: 'percent', value: 20,  label: '20% Off (GOLD20)' },
    'ARTISAN15': { type: 'percent', value: 15,  label: '15% Off (ARTISAN15)' },
    'SWEET10':   { type: 'flat',    value: 10,  label: '$10 Off (SWEET10)' },
};
const DELIVERY_FEE = 5.00;
let appliedCoupon = null;

function openCheckout() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty.');
        return;
    }
    // Close cart drawer
    cartDrawer.classList.remove('open');
    drawerOverlay.classList.remove('active');

    appliedCoupon = null;
    resetCouponUI();
    renderCheckoutItems();
    updateCheckoutSummary();
    updatePaymentForm('upi');

    document.getElementById('checkoutOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

function renderCheckoutItems() {
    const list = document.getElementById('checkoutItemsList');
    const countBadge = document.getElementById('checkoutItemCount');
    list.innerHTML = '';

    const totalQty = state.cart.reduce((s, i) => s + i.quantity, 0);
    countBadge.textContent = `${totalQty} item${totalQty !== 1 ? 's' : ''}`;

    state.cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'checkout-item-row';
        row.innerHTML = `
            <img class="checkout-item-img" src="${item.img}" alt="${item.name}"
                 onerror="this.src='';this.style.background='#1e1e26';">
            <div class="checkout-item-details">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-option">${item.customization}</div>
                <div class="checkout-item-unit-price">$${item.price.toFixed(2)} each</div>
            </div>
            <div class="checkout-item-right">
                <div class="checkout-item-total-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <div class="checkout-qty-controls">
                    <button class="co-qty-btn" onclick="coChangeQty('${item.cartItemId}', -1)">−</button>
                    <span class="co-qty-val">${item.quantity}</span>
                    <button class="co-qty-btn" onclick="coChangeQty('${item.cartItemId}', 1)">+</button>
                </div>
                <button class="co-remove-btn" onclick="coRemoveItem('${item.cartItemId}')" title="Remove">✕</button>
            </div>
        `;
        list.appendChild(row);
    });
}

window.coChangeQty = function(cartItemId, delta) {
    const item = state.cart.find(i => i.cartItemId === cartItemId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) state.cart = state.cart.filter(i => i.cartItemId !== cartItemId);
    updateCartUI();
    if (state.cart.length === 0) { closeCheckout(); showToast('Your cart is now empty.'); return; }
    renderCheckoutItems();
    updateCheckoutSummary();
};

window.coRemoveItem = function(cartItemId) {
    state.cart = state.cart.filter(i => i.cartItemId !== cartItemId);
    updateCartUI();
    if (state.cart.length === 0) { closeCheckout(); showToast('Your cart is now empty.'); return; }
    renderCheckoutItems();
    updateCheckoutSummary();
};

function updateCheckoutSummary() {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
    let discount = 0;
    if (appliedCoupon) {
        discount = appliedCoupon.type === 'percent'
            ? subtotal * (appliedCoupon.value / 100)
            : Math.min(appliedCoupon.value, subtotal);
    }
    const total = Math.max(0, subtotal - discount) + DELIVERY_FEE;

    document.getElementById('coSubtotal').textContent     = `$${subtotal.toFixed(2)}`;
    document.getElementById('coDelivery').textContent     = `$${DELIVERY_FEE.toFixed(2)}`;
    document.getElementById('coTotal').textContent        = `$${total.toFixed(2)}`;
    document.getElementById('placeOrderTotal').textContent = `$${total.toFixed(2)}`;

    const discountLine = document.getElementById('discountLine');
    if (appliedCoupon && discount > 0) {
        discountLine.style.display = 'flex';
        document.getElementById('discountLabel').textContent = appliedCoupon.label;
        document.getElementById('coDiscount').textContent    = `-$${discount.toFixed(2)}`;
    } else {
        discountLine.style.display = 'none';
    }
}

function applyCoupon() {
    const code  = document.getElementById('couponInput').value.trim().toUpperCase();
    const msgEl = document.getElementById('couponMessage');
    if (!code) {
        msgEl.className = 'coupon-message error';
        msgEl.textContent = '✕ Please enter a coupon code.';
        return;
    }
    if (COUPONS[code]) {
        appliedCoupon = { ...COUPONS[code], code };
        msgEl.className = 'coupon-message success';
        msgEl.textContent = `✓ Coupon applied — ${appliedCoupon.label}`;
    } else {
        appliedCoupon = null;
        msgEl.className = 'coupon-message error';
        msgEl.textContent = '✕ Invalid code. Try GOLD20, ARTISAN15 or SWEET10.';
    }
    updateCheckoutSummary();
}

function resetCouponUI() {
    const input = document.getElementById('couponInput');
    const msgEl = document.getElementById('couponMessage');
    if (input) input.value = '';
    if (msgEl) { msgEl.className = 'coupon-message'; msgEl.textContent = ''; }
}

function updatePaymentForm(method) {
    document.querySelectorAll('.payment-form').forEach(f => f.classList.remove('active'));
    const map = { upi: 'payFormUpi', card: 'payFormCard', cod: 'payFormCod' };
    const target = document.getElementById(map[method]);
    if (target) target.classList.add('active');
}

function placeOrder() {
    const method = document.querySelector('input[name="paymentMethod"]:checked')?.value;
    if (method === 'upi') {
        const upiId = document.getElementById('upiId').value.trim();
        if (!upiId || !upiId.includes('@')) { showToast('Please enter a valid UPI ID (e.g. name@upi)'); return; }
    } else if (method === 'card') {
        const num  = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const exp  = document.getElementById('cardExpiry').value.trim();
        const cvv  = document.getElementById('cardCvv').value.trim();
        const name = document.getElementById('cardName').value.trim();
        if (num.length < 12 || !exp || cvv.length < 3 || !name) {
            showToast('Please fill in all card details correctly.'); return;
        }
    }

    const btn = document.getElementById('btnPlaceOrder');
    const totalText = document.getElementById('placeOrderTotal').textContent;
    btn.innerHTML = '<span>Processing your order...</span><span class="place-order-total">✦</span>';
    btn.style.opacity = '0.75';
    btn.disabled = true;

    setTimeout(() => {
        state.cart = [];
        appliedCoupon = null;
        updateCartUI();
        closeCheckout();

        btn.innerHTML = `<span>Place Order</span><span class="place-order-total" id="placeOrderTotal">${totalText}</span>`;
        btn.style.opacity = '';
        btn.disabled = false;

        const methodLabels = { upi: 'UPI', card: 'Card', cod: 'Cash on Delivery' };
        document.querySelector('.modal-icon').innerHTML = '✦';
        document.querySelector('.modal-title').textContent = 'Order Placed!';
        document.querySelector('.modal-desc').innerHTML =
            `Your order has been placed via <strong>${methodLabels[method] || 'Payment'}</strong>.<br><br>
             Our master bakers are already preparing your selection with care.
             You will receive an SMS confirmation shortly. <em>Merci beaucoup!</em>`;
        modalOverlay.classList.add('active');
    }, 1800);
}

// Card number auto-formatter (adds spaces every 4 digits)
function formatCardNumber(e) {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = val.replace(/(\d{4})/g, '$1 ').trim();
}

// Attach checkout-specific listeners after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnBackCheckout')?.addEventListener('click', closeCheckout);
    document.getElementById('btnApplyCoupon')?.addEventListener('click', applyCoupon);
    document.getElementById('couponInput')?.addEventListener('keydown', e => {
        if (e.key === 'Enter') applyCoupon();
    });
    // Clicking hint codes auto-fills + applies
    document.querySelectorAll('.coupon-available-hint code').forEach(el => {
        el.addEventListener('click', () => {
            document.getElementById('couponInput').value = el.textContent;
            applyCoupon();
        });
    });
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', e => updatePaymentForm(e.target.value));
    });
    document.getElementById('cardNumber')?.addEventListener('input', formatCardNumber);
    document.getElementById('btnPlaceOrder')?.addEventListener('click', placeOrder);
});
