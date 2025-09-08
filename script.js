// TechStore E-commerce JavaScript

// Sample product data
const products = [
    {
        id: 1,
        name: "MacBook Pro 16-inch",
        category: "laptops",
        price: 2499.99,
        originalPrice: 2699.99,
        image: "https://via.placeholder.com/300x200/007bff/ffffff?text=MacBook+Pro",
        rating: 4.8,
        reviews: 245,
        description: "Powerful laptop with M2 Pro chip, perfect for professional work and creative tasks.",
        specifications: {
            "Processor": "Apple M2 Pro",
            "Memory": "16GB Unified Memory",
            "Storage": "512GB SSD",
            "Display": "16.2-inch Liquid Retina XDR",
            "Graphics": "19-core GPU"
        },
        inStock: true,
        featured: true
    },
    {
        id: 2,
        name: "iPhone 15 Pro Max",
        category: "phones",
        price: 1199.99,
        originalPrice: 1299.99,
        image: "https://via.placeholder.com/300x200/28a745/ffffff?text=iPhone+15+Pro",
        rating: 4.9,
        reviews: 512,
        description: "The ultimate iPhone experience with titanium design and A17 Pro chip.",
        specifications: {
            "Chip": "A17 Pro",
            "Display": "6.7-inch Super Retina XDR",
            "Camera": "48MP Main + 12MP Ultra Wide",
            "Storage": "256GB",
            "Battery": "Up to 29 hours video playback"
        },
        inStock: true,
        featured: true
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        category: "accessories",
        price: 349.99,
        originalPrice: 399.99,
        image: "https://via.placeholder.com/300x200/dc3545/ffffff?text=Sony+Headphones",
        rating: 4.7,
        reviews: 189,
        description: "Industry-leading noise canceling headphones with exceptional sound quality.",
        specifications: {
            "Type": "Over-ear, Wireless",
            "Battery Life": "Up to 30 hours",
            "Noise Canceling": "Advanced",
            "Connectivity": "Bluetooth 5.2",
            "Weight": "250g"
        },
        inStock: true,
        featured: false
    },
    {
        id: 4,
        name: "Dell XPS 13 Plus",
        category: "laptops",
        price: 1299.99,
        originalPrice: 1499.99,
        image: "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Dell+XPS+13",
        rating: 4.6,
        reviews: 156,
        description: "Ultra-portable laptop with stunning InfinityEdge display and premium build quality.",
        specifications: {
            "Processor": "Intel Core i7-1280P",
            "Memory": "16GB LPDDR5",
            "Storage": "512GB PCIe SSD",
            "Display": "13.4-inch FHD+",
            "Graphics": "Intel Iris Xe"
        },
        inStock: true,
        featured: false
    },
    {
        id: 5,
        name: "Samsung Galaxy S24 Ultra",
        category: "phones",
        price: 1299.99,
        originalPrice: 1399.99,
        image: "https://via.placeholder.com/300x200/fd7e14/ffffff?text=Galaxy+S24",
        rating: 4.8,
        reviews: 324,
        description: "The most advanced Galaxy smartphone with AI-powered features and S Pen.",
        specifications: {
            "Processor": "Snapdragon 8 Gen 3",
            "Display": "6.8-inch Dynamic AMOLED 2X",
            "Camera": "200MP Main + Triple Rear",
            "Storage": "256GB",
            "RAM": "12GB"
        },
        inStock: false,
        featured: true
    },
    {
        id: 6,
        name: "Apple Watch Series 9",
        category: "accessories",
        price: 429.99,
        originalPrice: 449.99,
        image: "https://via.placeholder.com/300x200/20c997/ffffff?text=Apple+Watch",
        rating: 4.7,
        reviews: 278,
        description: "Advanced smartwatch with health monitoring and fitness tracking capabilities.",
        specifications: {
            "Display": "45mm Always-On Retina",
            "Chip": "S9 SiP",
            "Battery": "Up to 18 hours",
            "Water Resistance": "50 meters",
            "Health Features": "ECG, Blood Oxygen, Sleep"
        },
        inStock: true,
        featured: false
    },
    {
        id: 7,
        name: "ASUS ROG Strix G16",
        category: "laptops",
        price: 1899.99,
        originalPrice: 2099.99,
        image: "https://via.placeholder.com/300x200/e83e8c/ffffff?text=ASUS+ROG",
        rating: 4.5,
        reviews: 134,
        description: "High-performance gaming laptop with RTX 4070 and 16-inch QHD display.",
        specifications: {
            "Processor": "Intel Core i7-13700HX",
            "Graphics": "NVIDIA GeForce RTX 4070",
            "Memory": "16GB DDR5",
            "Storage": "1TB PCIe SSD",
            "Display": "16-inch QHD 165Hz"
        },
        inStock: true,
        featured: true
    },
    {
        id: 8,
        name: "Google Pixel 8 Pro",
        category: "phones",
        price: 999.99,
        originalPrice: 1099.99,
        image: "https://via.placeholder.com/300x200/6610f2/ffffff?text=Pixel+8+Pro",
        rating: 4.6,
        reviews: 198,
        description: "AI-powered smartphone with advanced computational photography and pure Android.",
        specifications: {
            "Processor": "Google Tensor G3",
            "Display": "6.7-inch LTPO OLED",
            "Camera": "50MP Triple Rear + AI",
            "Storage": "128GB",
            "RAM": "12GB"
        },
        inStock: true,
        featured: false
    }
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Current filter
let currentFilter = 'all';

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartUI();
    
    // Add search functionality
    document.getElementById('searchInput').addEventListener('input', debounce(searchProducts, 300));
});

// Load and display products
function loadProducts(filter = 'all', searchTerm = '') {
    const container = document.getElementById('productsContainer');
    let filteredProducts = products;

    // Apply category filter
    if (filter !== 'all') {
        filteredProducts = products.filter(product => product.category === filter);
    }

    // Apply search filter
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Update filter buttons
    updateFilterButtons(filter);
    currentFilter = filter;

    // Generate HTML
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p class="text-muted">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredProducts.map(product => `
        <div class="col-lg-3 col-md-6 mb-4 fade-in">
            <div class="card product-card">
                <div class="position-relative">
                    <img src="${product.image}" class="card-img-top product-image" alt="${product.name}" onclick="showProductDetail(${product.id})">
                    ${product.featured ? '<span class="badge bg-warning position-absolute top-0 start-0 m-2">Featured</span>' : ''}
                    ${!product.inStock ? '<span class="badge bg-danger position-absolute top-0 end-0 m-2">Out of Stock</span>' : ''}
                </div>
                <div class="card-body">
                    <h6 class="card-title product-title" onclick="showProductDetail(${product.id})">${highlightSearchTerm(product.name, searchTerm)}</h6>
                    <div class="mb-2">
                        ${generateStarRating(product.rating)}
                        <small class="text-muted">(${product.reviews})</small>
                    </div>
                    <p class="card-text small text-muted">${highlightSearchTerm(product.description.substring(0, 80) + '...', searchTerm)}</p>
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div>
                            <span class="product-price">$${product.price}</span>
                            ${product.originalPrice > product.price ? 
                                `<span class="product-original-price ms-2">$${product.originalPrice}</span>` : ''}
                        </div>
                        ${product.originalPrice > product.price ? 
                            `<span class="badge bg-success">${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>` : ''}
                    </div>
                    <div class="d-grid gap-2">
                        ${product.inStock ? 
                            `<button class="btn btn-primary" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus me-2"></i>Add to Cart
                            </button>` :
                            `<button class="btn btn-secondary" disabled>
                                <i class="fas fa-times me-2"></i>Out of Stock
                            </button>`
                        }
                        <button class="btn btn-outline-primary btn-sm" onclick="showProductDetail(${product.id})">
                            <i class="fas fa-eye me-2"></i>View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter products by category
function filterProducts(category) {
    const searchTerm = document.getElementById('searchInput').value;
    loadProducts(category, searchTerm);
}

// Update filter button states
function updateFilterButtons(activeFilter) {
    document.querySelectorAll('.btn-group .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const filterMap = {
        'all': 0,
        'laptops': 1,
        'phones': 2,
        'accessories': 3
    };
    
    const buttons = document.querySelectorAll('.btn-group .btn');
    if (buttons[filterMap[activeFilter]]) {
        buttons[filterMap[activeFilter]].classList.add('active');
    }
}

// Search products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value;
    loadProducts(currentFilter, searchTerm);
}

// Highlight search terms
function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

// Generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let html = '';
    
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star text-warning"></i>';
    }
    
    if (halfStar) {
        html += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="far fa-star text-warning"></i>';
    }
    
    return html;
}

// Show product detail modal
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const title = document.getElementById('productModalTitle');
    const body = document.getElementById('productModalBody');

    title.textContent = product.name;
    
    body.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${product.image}" class="img-fluid rounded" alt="${product.name}">
                <div class="mt-3">
                    ${generateStarRating(product.rating)}
                    <span class="ms-2">${product.rating}/5 (${product.reviews} reviews)</span>
                </div>
            </div>
            <div class="col-md-6">
                <div class="mb-3">
                    <span class="h4 text-success">$${product.price}</span>
                    ${product.originalPrice > product.price ? 
                        `<span class="text-muted text-decoration-line-through ms-2">$${product.originalPrice}</span>
                         <span class="badge bg-success ms-2">${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>` : ''}
                </div>
                
                <p class="lead">${product.description}</p>
                
                <div class="mb-3">
                    <strong>Availability:</strong> 
                    ${product.inStock ? 
                        '<span class="text-success"><i class="fas fa-check me-1"></i>In Stock</span>' :
                        '<span class="text-danger"><i class="fas fa-times me-1"></i>Out of Stock</span>'
                    }
                </div>

                <h6>Specifications:</h6>
                <ul class="list-unstyled">
                    ${Object.entries(product.specifications).map(([key, value]) => 
                        `<li><strong>${key}:</strong> ${value}</li>`
                    ).join('')}
                </ul>

                <div class="d-grid gap-2 mt-4">
                    ${product.inStock ? 
                        `<button class="btn btn-primary btn-lg" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus me-2"></i>Add to Cart - $${product.price}
                        </button>` :
                        `<button class="btn btn-secondary btn-lg" disabled>
                            <i class="fas fa-times me-2"></i>Out of Stock
                        </button>`
                    }
                </div>
            </div>
        </div>
    `;

    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;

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

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showToast('Product added to cart!', 'success');
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-4">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <p class="text-muted">Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="row align-items-center">
                    <div class="col-2">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="col-5">
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">$${item.price}</small>
                    </div>
                    <div class="col-3">
                        <div class="quantity-controls">
                            <button onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <div class="col-2 text-end">
                        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                        <button class="btn btn-sm btn-outline-danger mt-1" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showToast('Item removed from cart', 'info');
}

// Clear entire cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        showToast('Cart cleared', 'info');
    }
}

// Checkout process
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'warning');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (confirm(`Proceed with checkout for $${total.toFixed(2)}?`)) {
        // Simulate checkout process
        showToast('Processing your order...', 'info');
        
        setTimeout(() => {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            
            // Close cart modal
            const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
            if (cartModal) cartModal.hide();
            
            showToast('Order placed successfully! Thank you for your purchase.', 'success');
        }, 2000);
    }
}

// Login function
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showToast('Please fill in all fields', 'warning');
        return;
    }

    // Simulate login
    showToast('Logging in...', 'info');
    
    setTimeout(() => {
        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        if (loginModal) loginModal.hide();
        
        showToast('Welcome back!', 'success');
        
        // Update login button to show user
        const loginBtn = document.querySelector('[data-bs-target="#loginModal"]');
        loginBtn.innerHTML = '<i class="fas fa-user-circle"></i> Welcome, User!';
        loginBtn.onclick = null;
    }, 1500);
}

// Show toast notification
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }

    const toastId = 'toast-' + Date.now();
    const bgClass = {
        'success': 'bg-success',
        'error': 'bg-danger',
        'warning': 'bg-warning',
        'info': 'bg-info'
    }[type] || 'bg-info';

    const toastHTML = `
        <div id="${toastId}" class="toast ${bgClass} text-white" role="alert">
            <div class="toast-header">
                <i class="fas fa-info-circle me-2"></i>
                <strong class="me-auto">TechStore</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;

    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
    toast.show();

    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add loading states to buttons
function addLoadingState(button) {
    const originalHTML = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Loading...';
    button.disabled = true;
    
    return () => {
        button.innerHTML = originalHTML;
        button.disabled = false;
    };
}

// Initialize tooltips and popovers if Bootstrap is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);