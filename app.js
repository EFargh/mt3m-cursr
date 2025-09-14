// Restaurant PWA JavaScript

// Menu data
const menuData = {
    appetizers: [
        {
            id: 1,
            name: "Bruschetta Classica",
            description: "Toasted bread with fresh tomatoes, basil, and garlic",
            price: 8.99,
            image: "https://images.unsplash.com/photo-1572441713132-51c75654db73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 2,
            name: "Antipasto Platter",
            description: "Selection of cured meats, cheeses, and olives",
            price: 16.99,
            image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 3,
            name: "Calamari Fritti",
            description: "Crispy fried squid rings with marinara sauce",
            price: 12.99,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
    ],
    pasta: [
        {
            id: 4,
            name: "Spaghetti Carbonara",
            description: "Classic Roman pasta with eggs, cheese, and pancetta",
            price: 18.99,
            image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 5,
            name: "Fettuccine Alfredo",
            description: "Creamy pasta with parmesan cheese and butter",
            price: 16.99,
            image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 6,
            name: "Penne Arrabbiata",
            description: "Spicy tomato sauce with garlic and red peppers",
            price: 15.99,
            image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
    ],
    pizza: [
        {
            id: 7,
            name: "Margherita",
            description: "Classic pizza with tomato, mozzarella, and basil",
            price: 14.99,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 8,
            name: "Quattro Stagioni",
            description: "Four seasons pizza with artichokes, mushrooms, ham, and olives",
            price: 19.99,
            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 9,
            name: "Diavola",
            description: "Spicy pizza with tomato, mozzarella, and spicy salami",
            price: 17.99,
            image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
    ],
    desserts: [
        {
            id: 10,
            name: "Tiramisu",
            description: "Classic Italian dessert with coffee and mascarpone",
            price: 7.99,
            image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 11,
            name: "Panna Cotta",
            description: "Creamy vanilla pudding with berry compote",
            price: 6.99,
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 12,
            name: "Cannoli",
            description: "Crispy pastry shells filled with sweet ricotta",
            price: 5.99,
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
    ],
    beverages: [
        {
            id: 13,
            name: "Italian Coffee",
            description: "Authentic espresso or cappuccino",
            price: 3.99,
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 14,
            name: "House Wine",
            description: "Selection of Italian red and white wines",
            price: 8.99,
            image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 15,
            name: "Limoncello",
            description: "Traditional Italian lemon liqueur",
            price: 6.99,
            image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
    ]
};

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'appetizers';

// DOM elements
const menuItemsContainer = document.getElementById('menu-items');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const installPrompt = document.getElementById('install-prompt');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    registerServiceWorker();
    setupEventListeners();
    updateCartDisplay();
    checkInstallPrompt();
});

function initializeApp() {
    displayMenuItems('appetizers');
    setupMobileMenu();
}

function setupEventListeners() {
    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            switchCategory(category);
        });
    });

    // Cart link
    document.querySelector('.cart-link').addEventListener('click', function(e) {
        e.preventDefault();
        openCart();
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCart();
        }
    });
}

function setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

function switchCategory(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Display menu items
    displayMenuItems(category);
}

function displayMenuItems(category) {
    const items = menuData[category] || [];
    menuItemsContainer.innerHTML = '';

    items.forEach(item => {
        const menuItem = createMenuItem(item);
        menuItemsContainer.appendChild(menuItem);
    });
}

function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 10px; margin-bottom: 1rem;">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-item-price">
            <span class="price">$${item.price.toFixed(2)}</span>
            <button class="add-to-cart" onclick="addToCart(${item.id})">
                <i class="fas fa-plus"></i> Add to Cart
            </button>
        </div>
    `;
    return menuItem;
}

function addToCart(itemId) {
    const allItems = Object.values(menuData).flat();
    const item = allItems.find(item => item.id === itemId);
    
    if (item) {
        const existingItem = cart.find(cartItem => cartItem.id === itemId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }
        
        saveCart();
        updateCartDisplay();
        showAddToCartAnimation();
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
    displayCartItems();
}

function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
            return;
        }
        saveCart();
        updateCartDisplay();
        displayCartItems();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

function openCart() {
    cartModal.style.display = 'block';
    displayCartItems();
}

function closeCart() {
    cartModal.style.display = 'none';
}

function displayCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="btn btn-secondary" onclick="removeFromCart(${item.id})" style="margin-left: 1rem; padding: 5px 10px; font-size: 0.8rem;">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // In a real app, this would integrate with a payment system
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order! Total: $${total.toFixed(2)}\n\nThis is a demo. In a real app, this would process your payment.`);
    
    // Clear cart after checkout
    cart = [];
    saveCart();
    updateCartDisplay();
    closeCart();
}

function showAddToCartAnimation() {
    // Simple animation feedback
    const cartIcon = document.querySelector('.cart-link');
    cartIcon.style.transform = 'scale(1.2)';
    cartIcon.style.color = '#8B4513';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
        cartIcon.style.color = '';
    }, 300);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// PWA functionality
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    }
}

function checkInstallPrompt() {
    let deferredPrompt;
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        installPrompt.style.display = 'block';
    });
    
    window.installApp = function() {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                }
                deferredPrompt = null;
                installPrompt.style.display = 'none';
            });
        }
    };
    
    window.dismissInstall = function() {
        installPrompt.style.display = 'none';
    };
}

// Handle app installation
window.addEventListener('appinstalled', (evt) => {
    console.log('App was installed');
    installPrompt.style.display = 'none';
});

// Handle online/offline status
window.addEventListener('online', () => {
    console.log('App is online');
});

window.addEventListener('offline', () => {
    console.log('App is offline');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states for better UX
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Handle form submissions (if you add contact forms later)
function handleFormSubmit(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted');
    });
}

// Add touch gestures for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up
            console.log('Swipe up detected');
        } else {
            // Swipe down
            console.log('Swipe down detected');
        }
    }
}

// Performance optimization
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

// Optimize scroll events
const optimizedScrollHandler = debounce(function() {
    // Handle scroll events here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);