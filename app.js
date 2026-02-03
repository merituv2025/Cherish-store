// ========================================
// SHOPPING CART APPLICATION
// ========================================

let cart = [];
let currentFilter = 'all';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadVideos();
    setupEventListeners();
    loadCartFromStorage();
    updateCartUI();
});

// ========================================
// PRODUCT LOADING & FILTERING
// ========================================

function loadProducts(category = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    const products = getProductsByCategory(category);
    
    productsGrid.innerHTML = '';
    
    products.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.1}s`;
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animation = 'fadeInUp 0.6s ease forwards';
    card.style.opacity = '0';
    
    card.innerHTML = `
        <div class="product-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description.substring(0, 80)}...</p>
            <div class="product-footer">
                <span class="product-price">₹${product.price.toLocaleString()}</span>
                <button class="add-to-cart" onclick="addToCart(${product.id}); event.stopPropagation();">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    card.onclick = () => openProductModal(product.id);
    
    return card;
}

function openProductModal(productId) {
    const product = getProductById(productId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="product-modal-grid">
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-modal-image">
            </div>
            <div class="product-modal-info">
                <h2>${product.name}</h2>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-modal-price">₹${product.price.toLocaleString()}</div>
                <p class="product-modal-description">${product.description}</p>
                <button class="cta-button" onclick="addToCart(${product.id}); closeProductModal();">
                    Add to Cart
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M3 3H5L5.4 5M7 13H15L19 5H5.4M7 13L5.4 5M7 13L5.7 15.3C5.3 16 5.8 17 6.6 17H15M15 17C14.4 17 14 17.4 14 18C14 18.6 14.4 19 15 19C15.6 19 16 18.6 16 18C16 17.4 15.6 17 15 17ZM8 18C8 18.6 7.6 19 7 19C6.4 19 6 18.6 6 18C6 17.4 6.4 17 7 17C7.6 17 8 17.4 8 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// ========================================
// VIDEO LOADING
// ========================================

function loadVideos() {
    const videosGrid = document.getElementById('videosGrid');
    
    videosData.forEach((video, index) => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        videoCard.style.animationDelay = `${index * 0.1}s`;
        videoCard.style.animation = 'fadeInUp 0.6s ease forwards';
        videoCard.style.opacity = '0';
        
        videoCard.innerHTML = `
            <div class="video-wrapper">
                <iframe 
                    src="${video.videoUrl}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-description">${video.description}</p>
            </div>
        `;
        
        videosGrid.appendChild(videoCard);
    });
}

// ========================================
// CART MANAGEMENT
// ========================================

function addToCart(productId) {
    const product = getProductById(productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
            </div>
        `).join('');
    }
    
    const total = calculateTotal();
    cartTotal.textContent = `₹${total.toLocaleString()}`;
}

function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function calculateShipping(subtotal) {
    if (subtotal >= CONFIG.shipping.freeShippingThreshold) {
        return 0;
    }
    return CONFIG.shipping.standardShippingCost;
}

function saveCartToStorage() {
    localStorage.setItem('lovehaven_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('lovehaven_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// ========================================
// CHECKOUT PROCESS
// ========================================

function openCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const modal = document.getElementById('checkoutModal');
    const checkoutItems = document.getElementById('checkoutItems');
    const subtotal = calculateTotal();
    const shipping = calculateShipping(subtotal);
    const total = subtotal + shipping;
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} (x${item.quantity})</span>
            <span>₹${(item.price * item.quantity).toLocaleString()}</span>
        </div>
    `).join('');
    
    document.getElementById('checkoutSubtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    document.getElementById('checkoutTotal').textContent = `₹${total.toLocaleString()}`;
    
    modal.classList.add('active');
    toggleCart(); // Close cart sidebar
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('checkoutForm').reset();
}

// ========================================
// PAYMENT PROCESSING
// ========================================

document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const customerDetails = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        pincode: formData.get('pincode'),
        instructions: formData.get('instructions')
    };
    
    const subtotal = calculateTotal();
    const shipping = calculateShipping(subtotal);
    const total = subtotal + shipping;
    
    // Initialize Razorpay
    const options = {
        key: CONFIG.razorpay.keyId,
        amount: total * 100, // Amount in paise
        currency: CONFIG.razorpay.currency,
        name: CONFIG.razorpay.companyName,
        description: 'Valentine\'s Day Gift Purchase',
        image: CONFIG.razorpay.companyLogo,
        prefill: {
            name: customerDetails.name,
            email: customerDetails.email,
            contact: customerDetails.phone
        },
        theme: {
            color: '#ff1744'
        },
        handler: function(response) {
            handlePaymentSuccess(response, customerDetails, total);
        },
        modal: {
            ondismiss: function() {
                showNotification('Payment cancelled');
            }
        }
    };
    
    const razorpay = new Razorpay(options);
    razorpay.open();
});

async function handlePaymentSuccess(paymentResponse, customerDetails, totalAmount) {
    const orderData = {
        orderId: generateOrderId(),
        paymentId: paymentResponse.razorpay_payment_id,
        timestamp: new Date().toISOString(),
        customer: customerDetails,
        items: cart.map(item => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            subtotal: item.price * item.quantity
        })),
        subtotal: calculateTotal(),
        shipping: calculateShipping(calculateTotal()),
        total: totalAmount,
        status: 'confirmed'
    };
    
    // Send order data to webhook
    try {
        await sendOrderToWebhook(orderData);
    } catch (error) {
        console.error('Failed to send order to webhook:', error);
        // Still show success to user even if webhook fails
    }
    
    // Clear cart and show success
    cart = [];
    saveCartToStorage();
    updateCartUI();
    closeCheckoutModal();
    showSuccessModal();
}

async function sendOrderToWebhook(orderData) {
    try {
        const response = await fetch(CONFIG.webhook.url, {
            method: CONFIG.webhook.method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        
        if (!response.ok) {
            throw new Error('Webhook request failed');
        }
        
        console.log('Order sent to webhook successfully');
        return response;
    } catch (error) {
        console.error('Webhook error:', error);
        throw error;
    }
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('active');
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
}

function generateOrderId() {
    return 'LH' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// ========================================
// EVENT LISTENERS
// ========================================

function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.category;
            currentFilter = category;
            loadProducts(category);
        });
    });
    
    // Cart link
    document.querySelector('.cart-link').addEventListener('click', (e) => {
        e.preventDefault();
        toggleCart();
    });
    
    // Navigation
    document.querySelectorAll('.nav-link:not(.cart-link)').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            scrollToSection(target);
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #ff1744, #ff4081);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(255, 23, 68, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        font-family: 'Cormorant Garamond', serif;
        font-size: 1.1rem;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to CSS via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);