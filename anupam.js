// Global variables
let cart = JSON.parse(localStorage.getItem('anupamCart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('anupamWishlist') || '[]');

// Product database with pricing and descriptions
const productDatabase = {
    'sofa': {
        title: 'Premium Sofa Collection',
        description: 'Discover our luxurious sofa collection designed for ultimate comfort and style',
        products: [
            { 
                id: 's1', 
                name: 'Royal Velvet L-Shape Sofa', 
                price: 129999, 
                originalPrice: null,
                category: 'Luxury Sofa',
                icon: '🛋️',
                description: 'Premium velvet upholstery with hardwood frame and high-density foam cushioning.'
            },
            { 
                id: 's2', 
                name: 'Contemporary Sectional Sofa', 
                price: 89999, 
                originalPrice: null,
                category: 'Modern Sofa',
                icon: '🪑',
                description: 'Modular design with premium fabric and ergonomic support for family comfort.'
            },
            { 
                id: 's3', 
                name: 'Leather Recliner Sofa Set', 
                price: 159999, 
                originalPrice: null,
                category: 'Premium Leather',
                icon: '🛋️',
                description: 'Genuine leather with electric reclining mechanism and lumbar support.'
            },
            { 
                id: 's4', 
                name: 'Minimalist 3-Seater Sofa', 
                price: 65999, 
                originalPrice: null,
                category: 'Minimalist',
                icon: '🪑',
                description: 'Clean lines and neutral tones perfect for modern living spaces.'
            }
        ]
    },
    'mattress': {
        title: 'Premium Mattress Collection',
        description: 'Experience the perfect night\'s sleep with our scientifically designed mattresses',
        products: [
            { 
                id: 'm1', 
                name: 'Memory Foam Ortho Mattress', 
                price: 45999, 
                originalPrice: null,
                category: 'Memory Foam',
                icon: '🛏️',
                description: 'Medical-grade memory foam with temperature regulation and spinal alignment.'
            },
            { 
                id: 'm2', 
                name: 'Luxury Spring Mattress', 
                price: 65999, 
                originalPrice: null,
                category: 'Spring',
                icon: '🛏️',
                description: 'Premium pocket springs with organic cotton cover and edge support.'
            },
            { 
                id: 'm3', 
                name: 'Hybrid Gel-Infused Mattress', 
                price: 55999, 
                originalPrice: null,
                category: 'Hybrid',
                icon: '🛏️',
                description: 'Combination of memory foam and springs with cooling gel layer.'
            },
            { 
                id: 'm4', 
                name: 'Bamboo Fiber Mattress', 
                price: 39999, 
                originalPrice: null,
                category: 'Eco-Friendly',
                icon: '🛏️',
                description: 'Natural bamboo fibers with anti-bacterial and moisture-wicking properties.'
            }
        ]
    },
    'blankets': {
                title: 'Premium Blankets & Throws Collection',
                description: 'Cozy up with our luxurious blankets and throws designed for ultimate comfort',
                products: [
                    { 
                        id: 'bl1', 
                        name: 'Luxury Wool Blanket', 
                        price: 15999, 
                        originalPrice: null,
                        category: 'Wool Blankets',
                        icon: '🧶',
                        description: 'Premium merino wool blanket with temperature regulation and natural softness.'
                    },
                    { 
                        id: 'bl2', 
                        name: 'Cotton Comforter Set', 
                        price: 12999, 
                        originalPrice: null,
                        category: 'Cotton Bedding',
                        icon: '🛏️',
                        description: 'Breathable cotton comforter with hypoallergenic filling, perfect for all seasons.'
                    },
                    { 
                        id: 'bl3', 
                        name: 'Weighted Therapy Blanket', 
                        price: 18999, 
                        originalPrice: null,
                        category: 'Therapy Blankets',
                        icon: '💤',
                        description: 'Medical-grade weighted blanket for better sleep and anxiety relief.'
                    },
                    { 
                        id: 'bl4', 
                        name: 'Silk Throw Collection', 
                        price: 22999, 
                        originalPrice: null,
                        category: 'Luxury Throws',
                        icon: '✨',
                        description: 'Hand-woven silk throws with intricate patterns, set of 3 pieces.'
                    }
                ]
            },
    'bedroom': {
        title: 'Complete Bedroom Collection',
        description: 'Transform your bedroom into a luxury retreat with our curated furniture sets',
        products: [
            { 
                id: 'b1', 
                name: 'King Size Bed with Storage', 
                price: 95999, 
                originalPrice: null,
                category: 'Beds',
                icon: '🛏️',
                description: 'Solid wood construction with hydraulic storage and premium upholstery.'
            },
            { 
                id: 'b2', 
                name: '6-Door Wardrobe Set', 
                price: 125999, 
                originalPrice: null,
                category: 'Storage',
                icon: '👔',
                description: 'Spacious wardrobe with mirror, drawers, and hanging compartments.'
            }
        ]
    },
    'pillows': {
        title: 'Pillows & Cushions Collection',
        description: 'Complete your comfort with our premium pillows and decorative cushions',
        products: [
            { 
                id: 'p1', 
                name: 'Memory Foam Pillow Set', 
                price: 8999,
                originalPrice: null,
                category: 'Sleep Pillows',
                icon: '🛏️',
                description: 'Contoured memory foam with bamboo fiber cover, set of 2.'
            },
            { 
                id: 'p2', 
                name: 'Designer Cushion Collection', 
                price: 12999, 
                originalPrice: null,
                category: 'Decorative',
                icon: '🪑',
                description: 'Hand-embroidered cushions in premium fabrics, set of 4.'
            }
        ]
    },
    'new': {
        title: 'New Arrivals',
        description: 'Latest additions to our premium furniture collection',
        products: [
            { 
                id: 'new1', 
                name: '2024 Luxury Sofa Collection', 
                price: 149999, 
                originalPrice: null,
                category: 'New Arrival',
                icon: '🛋️',
                description: 'Latest design with smart features and premium materials.'
            },
            { 
                id: 'new2', 
                name: 'Smart Mattress Technology', 
                price: 85999, 
                originalPrice: null,
                category: 'New Arrival',
                icon: '🛏️',
                description: 'App-controlled mattress with sleep tracking and temperature control.'
            }
        ]
    },
    'bestsellers': {
                title: 'Best Selling Products',
                description: 'Our most loved furniture pieces chosen by thousands of satisfied customers',
                products: [
                    { 
                        id: 'bs1', 
                        name: 'Customer Favorite Sofa', 
                        price: 89999, 
                        originalPrice: null,
                        category: 'Best Seller',
                        icon: '🛋️',
                        description: 'Our #1 selling sofa with over 5000+ happy customers.'
                    },
                    { 
                        id: 'bs2', 
                        name: 'Top Rated Mattress', 
                        price: 45999, 
                        originalPrice: null,
                        category: 'Best Seller',
                        icon: '🛏️',
                        description: '5-star rated mattress with excellent comfort and durability.'
                    },
                    { 
                        id: 'bs3', 
                        name: 'Popular Dining Set', 
                        price: 75999, 
                        originalPrice: null,
                        category: 'Best Seller',
                        icon: '🍽️',
                        description: '6-seater dining set loved by families across India.'
                    }
                ]
            },
    'sale': {
        title: 'Warehouse Sale - Up to 50% Off!',
        description: 'Limited time offers on premium furniture - grab these deals before they\'re gone!',
        products: [
            { 
                id: 'sale1', 
                name: 'Premium Sofa - Sale', 
                price: 49999, 
                originalPrice: 99999,
                category: 'Sale Item',
                icon: '🛋️',
                description: 'Limited stock clearance - 50% off on this luxury sofa set.'
            }
        ]
    },
    'special': {
                title: 'Latest Edition - Special Designer Collection',
                description: 'Exclusive limited-edition pieces crafted by renowned furniture designers',
                products: [
                    { 
                        id: 'sp1', 
                        name: 'Artist Edition Luxury Sofa', 
                        price: 299999, 
                        originalPrice: null,
                        category: 'Designer Exclusive',
                        icon: '🎨',
                        description: 'Limited edition sofa designed by internationally acclaimed furniture artist.'
                    },
                    { 
                        id: 'sp2', 
                        name: 'Heritage Crafted Bed Set', 
                        price: 249999, 
                        originalPrice: null,
                        category: 'Heritage Collection',
                        icon: '👑',
                        description: 'Hand-carved wooden bed set using traditional Indian craftsmanship techniques.'
                    },
                    { 
                        id: 'sp3', 
                        name: 'Smart Home Office Suite', 
                        price: 189999, 
                        originalPrice: null,
                        category: 'Smart Furniture',
                        icon: '💻',
                        description: 'AI-integrated office furniture with wireless charging and mood lighting.'
                    }
                ]
            },
    'living-room': {
                title: 'Complete Living Room Collection',
                description: 'Transform your living space with our curated furniture and decor pieces',
                products: [
                    { 
                        id: 'lr1', 
                        name: 'Modern Entertainment Center', 
                        price: 85999, 
                        originalPrice: null,
                        category: 'TV Units',
                        icon: '📺',
                        description: 'Wall-mounted entertainment center with LED backlighting and cable management.'
                    },
                    { 
                        id: 'lr2', 
                        name: 'Glass Coffee Table Set', 
                        price: 45999, 
                        originalPrice: null,
                        category: 'Coffee Tables',
                        icon: '☕',
                        description: 'Tempered glass coffee table with matching side tables, set of 3.'
                    },
                    { 
                        id: 'lr3', 
                        name: 'Premium Accent Chairs', 
                        price: 65999, 
                        originalPrice: null,
                        category: 'Seating',
                        icon: '🪑',
                        description: 'Ergonomic accent chairs with premium fabric upholstery, pair of 2.'
                    }
                ]
            },
            'readytoship': {
                title: 'Ready to Ship - Express Delivery',
                description: 'Get your furniture delivered within 48-72 hours across India',
                products: [
                    { 
                        id: 'rts1', 
                        name: 'Quick Ship Sofa Set', 
                        price: 79999, 
                        originalPrice: null,
                        category: 'Express Delivery',
                        icon: '🚚',
                        description: 'Premium 3-seater sofa set available for immediate shipment.'
                    },
                    { 
                        id: 'rts2', 
                        name: 'Express Mattress Deal', 
                        price: 39999, 
                        originalPrice: null,
                        category: 'Express Delivery',
                        icon: '⚡',
                        description: 'Memory foam mattress with 48-hour delivery guarantee.'
                    }
                ]
            },

};

// Hero carousel data
const heroSlides = [
    {
        title: "Of Myths and Memories",
        subtitle: "A piece of folklore reflecting emotion to do the talking."
    },
    {
        title: "Priority to Comfort",
        subtitle: "Scandinavian design meets modern comfort and functionality."
    },
    {
        title: "Amazing Collection",
        subtitle: "Handcrafted pieces that tell stories of traditional craftsmanship."
    },
    {
        title: "Serenité",
        subtitle: "Contemporary living redefined with elegant simplicity."
    }
];

let currentSlide = 0;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    updateCounters();
    startHeroCarousel();
});

// Hero carousel functionality
function changeHero(direction) {
    currentSlide += direction;
    if (currentSlide >= heroSlides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = heroSlides.length - 1;
    
    const slide = heroSlides[currentSlide];
    document.getElementById('heroTitle').textContent = slide.title;
    document.getElementById('heroSubtitle').textContent = slide.subtitle;
    document.getElementById('slide-counter').textContent = `0${currentSlide + 1} —— 0${heroSlides.length}`;
    
    // Add slide animation
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 300);
}

function startHeroCarousel() {
    setInterval(() => {
        changeHero(1);
    }, 5000);
}

// Navigation functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function goHome() {
    document.getElementById('main-content').innerHTML = getHomepageContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Main function to load product pages
// Main function to load product pages with better error handling
function loadProductPage(category) {
    console.log("loadProductPage called with category:", category);
    
    const categoryData = productDatabase[category];
    if (!categoryData) {
        console.error("Category not found:", category);
        showAlert(`${category} section coming soon!`);
        return;
    }
    
    if (!categoryData.products || categoryData.products.length === 0) {
        console.error("No products found for category:", category);
        showAlert(`No products available in ${category} section yet!`);
        return;
    }
    
    console.log("Loading products for category:", category, "Products count:", categoryData.products.length);
    
    const productPageHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>${categoryData.title}</h2>
                    <p>${categoryData.description}</p>
                </div>
                
                <div class="products-grid">
                    ${categoryData.products.map(product => createProductCard(product)).join('')}
                </div>
            </div>
        </section>
    `;
    
    document.getElementById('main-content').innerHTML = productPageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// Create product card HTML
function createProductCard(product) {
    const formattedPrice = `₹${product.price.toLocaleString()}`;
    const originalPriceHTML = product.originalPrice ? 
        `<span class="product-original-price">₹${product.originalPrice.toLocaleString()}</span>` : '';
    
    const isInCart = cart.some(item => item.id === product.id);
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    const cartButtonText = isInCart ? "Remove from Cart" : "Add to Cart";
    const wishlistIcon = isInWishlist ? "♥" : "♡";

    return `
        <div class="product-card">
            <div class="product-image">
                ${product.icon}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    ${originalPriceHTML}
                    ${formattedPrice}
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="toggleCart('${product.id}', '${product.name}', ${product.price})" style="background: ${isInCart ? '#dc3545' : 'linear-gradient(135deg, #4a90e2, #2c5282)'}">
                        ${cartButtonText}
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist('${product.id}', '${product.name}', ${product.price})" style="color: ${isInWishlist ? '#ff4757' : '#4a90e2'}">
                        ${wishlistIcon}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to load search page
function loadSearchPage() {
    const searchPageHTML = `
        <div class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Search Products</h2>
                    <p>Find exactly what you're looking for</p>
                </div>
                
                <div class="search-container">
                    <div class="search-input-wrapper">
                        <input type="text" id="search-input" placeholder="Search for furniture, mattresses, pillows..." 
                               onkeyup="performSearch()" autocomplete="off">
                        <span class="search-icon">🔍</span>
                    </div>
                    <div class="search-filters">
                        <button class="filter-btn active" onclick="setSearchFilter('all')">All</button>
                        <button class="filter-btn" onclick="setSearchFilter('sofa')">Sofas</button>
                        <button class="filter-btn" onclick="setSearchFilter('mattress')">Mattresses</button>
                        <button class="filter-btn" onclick="setSearchFilter('bedroom')">Bedroom</button>
                        <button class="filter-btn" onclick="setSearchFilter('pillows')">Pillows</button>
                        <button class="filter-btn" onclick="setSearchFilter('blankets')">Blankets</button>
                    </div>
                </div>
                
                <div id="search-results">
                    ${generateInitialSearchResults()}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('main-content').innerHTML = searchPageHTML;
    document.getElementById('search-input').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Global search variables
let currentSearchFilter = 'all';
let searchTimeout = null;

// Function to perform search
function performSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
        const results = searchProducts(searchTerm, currentSearchFilter);
        displaySearchResults(results, searchTerm);
    }, 300); // Debounce search by 300ms
}

// Function to search products
function searchProducts(searchTerm, category = 'all') {
    let allProducts = [];
    
    // Collect all products from database
    Object.keys(productDatabase).forEach(categoryKey => {
        const categoryData = productDatabase[categoryKey];
        if (categoryData.products) {
            categoryData.products.forEach(product => {
                allProducts.push({
                    ...product,
                    categoryKey: categoryKey,
                    categoryTitle: categoryData.title
                });
            });
        }
    });
    
    // Filter by category first
    if (category !== 'all') {
        allProducts = allProducts.filter(product => 
            product.categoryKey === category
        );
    }
    
    // Filter by search term if provided
    if (searchTerm) {
        allProducts = allProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.categoryKey.toLowerCase().includes(searchTerm)
        );
    }
    
    return allProducts;
}

// Function to set search filter
function setSearchFilter(category) {
    currentSearchFilter = category;
    
    // Update filter button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Perform new search with filter
    performSearch();
}

// Function to display search results
function displaySearchResults(results, searchTerm) {
    const resultsContainer = document.getElementById('search-results');
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>No products found</h3>
                <p>${searchTerm ? `No results for "${searchTerm}"` : 'Try a different search term'}</p>
                <p>Try searching for: sofas, mattresses, pillows, blankets, bedroom furniture</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = `
        <div class="search-results-header">
            <h3>Found ${results.length} product${results.length !== 1 ? 's' : ''}</h3>
            ${searchTerm ? `<p>Results for "${searchTerm}"</p>` : ''}
        </div>
        <div class="products-grid">
            ${results.map(product => generateSearchProductCard(product)).join('')}
        </div>
    `;
}

// Function to generate search product card
function generateSearchProductCard(product) {
    const isInCart = cart.some(item => item.id === product.id);
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const wishlistIcon = isInWishlist ? "♥" : "♡";
    
    return `
        <div class="product-card search-product-card">
            <div class="product-image">
                ${product.icon}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    ${product.originalPrice ? 
                        `<span class="product-original-price">₹${product.originalPrice.toLocaleString()}</span>` 
                        : ''
                    }
                    ₹${product.price.toLocaleString()}
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="toggleCart('${product.id}', '${product.name}', ${product.price})" 
                            style="background: ${isInCart ? '#dc3545' : 'linear-gradient(135deg, #4a90e2, #2c5282)'}">
                        ${isInCart ? 'REMOVE FROM CART' : 'ADD TO CART'}
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist('${product.id}', '${product.name}', ${product.price})" 
                            style="color: ${isInWishlist ? '#ff4757' : '#4a90e2'}">
                        ${wishlistIcon}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to generate initial search results (show popular products)
function generateInitialSearchResults() {
    const popularProducts = searchProducts('', 'all').slice(0, 12); // Show first 12 products
    
    return `
        <div class="search-results-header">
            <h3>Popular Products</h3>
            <p>Discover our most loved items</p>
        </div>
        <div class="products-grid">
            ${popularProducts.map(product => generateSearchProductCard(product)).join('')}
        </div>
    `;
}

// Function to handle search suggestions (optional enhancement)
function getSearchSuggestions(searchTerm) {
    const suggestions = [];
    const allProducts = searchProducts('', 'all');
    
    allProducts.forEach(product => {
        if (product.name.toLowerCase().includes(searchTerm.toLowerCase())) {
            suggestions.push(product.name);
        }
    });
    
    return [...new Set(suggestions)].slice(0, 5); // Return unique suggestions, max 5
}

// Global login variables
let currentUser = JSON.parse(localStorage.getItem('anupamUser') || 'null');

// Function to load login page
function loadLoginPage() {
    const loginPageHTML = `
        <div class="login-page">
            <div class="login-container">
                <div class="login-left">
                    <div class="login-form-wrapper">
                        <div class="login-header">
                            <h2>Hello Again!</h2>
                            <p>Let's get started with your 30 days trial</p>
                        </div>
                        
                        <form class="login-form" onsubmit="handleLogin(event)">
                            <div class="input-group">
                                <input type="email" id="login-email" placeholder="Email" required>
                            </div>
                            
                            <div class="input-group">
                                <input type="password" id="login-password" placeholder="Password" required>
                                <button type="button" class="password-toggle" onclick="togglePassword('login-password')">
                                    <span id="password-icon">👁️</span>
                                </button>
                            </div>
                            
                            <div class="login-options">
                                <label class="remember-me">
                                    <input type="checkbox" id="remember-me">
                                    <span class="checkmark"></span>
                                    Remember me
                                </label>
                                <a href="#" class="forgot-password" onclick="showForgotPassword()">Forgot Password?</a>
                            </div>
                            
                            <button type="submit" class="login-btn">Sign In</button>
                            
                            <div class="login-divider">
                                <span>Or continue with</span>
                            </div>
                            
                            <div class="social-login">
                                <button type="button" class="social-btn google-btn" onclick="handleSocialLogin('google')">
                                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIyLjU2IDEyLjI1QzIyLjU2IDExLjQ3IDIyLjQ5IDEwLjcyIDIyLjM2IDEwSDE2VjE0LjI1SDEyLjA5QzEyLjAxIDE0Ljk3IDEyLjIzIDE2LjEzIDEyLjIzIDE2LjEzTDEyLjI1IDE2LjE1QzEyLjI1IDE2LjE1IDEzLjA1IDE2LjQ1IDEzLjA1IDE2LjQ1TDEzLjA1IDE2LjQ1QzEzLjA1IDE2LjQ1IDEzLjA1IDE2LjQ1IDEzLjA1IDE2LjQ1WiIgZmlsbD0iIzQyODVGNCIvPgo8L3N2Zz4K" alt="Google">
                                </button>
                                <button type="button" class="social-btn apple-btn" onclick="handleSocialLogin('apple')">
                                    🍎
                                </button>
                                <button type="button" class="social-btn facebook-btn" onclick="handleSocialLogin('facebook')">
                                    📘
                                </button>
                            </div>
                            
                            <div class="signup-link">
                                Don't have an account? <a href="#" onclick="loadSignupPage()">Sign Up</a>
                            </div>
                        </form>
                    </div>
                </div>
                
                <div class="login-right">
                    <div class="login-illustration">
                        <div class="illustration-content">
                            <div class="illustration-text">
                                <h3>Welcome to Anupam World</h3>
                                <p>Discover premium furniture for your dream home</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <button class="back-to-home" onclick="goHome()">← Back to Home</button>
        </div>
    `;
    
    document.getElementById('main-content').innerHTML = loginPageHTML;
    document.getElementById('login-email').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Function to load signup page
function loadSignupPage() {
    const signupPageHTML = `
        <div class="login-page">
            <div class="login-container">
                <div class="login-left">
                    <div class="login-form-wrapper">
                        <div class="login-header">
                            <h2>Create Account</h2>
                            <p>Join Anupam World and start your furniture journey</p>
                        </div>
                        
                        <form class="login-form" onsubmit="handleSignup(event)">
                            <div class="input-group">
                                <input type="text" id="signup-name" placeholder="Full Name" required>
                            </div>
                            
                            <div class="input-group">
                                <input type="email" id="signup-email" placeholder="Email" required>
                            </div>
                            
                            <div class="input-group">
                                <input type="tel" id="signup-phone" placeholder="Phone Number" required>
                            </div>
                            
                            <div class="input-group">
                                <input type="password" id="signup-password" placeholder="Password" required>
                                <button type="button" class="password-toggle" onclick="togglePassword('signup-password')">
                                    <span id="password-icon-signup">👁️</span>
                                </button>
                            </div>
                            
                            <div class="input-group">
                                <input type="password" id="signup-confirm-password" placeholder="Confirm Password" required>
                            </div>
                            
                            <div class="login-options">
                                <label class="remember-me">
                                    <input type="checkbox" id="terms-checkbox" required>
                                    <span class="checkmark"></span>
                                    I agree to the <a href="#" onclick="showTerms()">Terms & Conditions</a>
                                </label>
                            </div>
                            
                            <button type="submit" class="login-btn">Create Account</button>
                            
                            <div class="signup-link">
                                Already have an account? <a href="#" onclick="loadLoginPage()">Sign In</a>
                            </div>
                        </form>
                    </div>
                </div>
                
                <div class="login-right">
                    <div class="login-illustration signup-illustration">
                        <div class="illustration-content">
                            <div class="illustration-text">
                                <h3>Start Your Journey</h3>
                                <p>Create an account and explore our premium collections</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <button class="back-to-home" onclick="goHome()">← Back to Home</button>
        </div>
    `;
    
    document.getElementById('main-content').innerHTML = signupPageHTML;
    document.getElementById('signup-name').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Function to handle login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Simple validation (in a real app, this would be server-side)
    if (email && password) {
        // Simulate login process
        const userData = {
            email: email,
            name: email.split('@')[0], // Use part before @ as name
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        
        // Store user data
        localStorage.setItem('anupamUser', JSON.stringify(userData));
        currentUser = userData;
        
        // Update UI
        updateLoginStatus();
        showNotification(`Welcome back, ${userData.name}!`);
        goHome();
    } else {
        showNotification('Please fill in all fields');
    }
}

// Function to handle signup
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const termsAccepted = document.getElementById('terms-checkbox').checked;
    
    // Validation
    if (!name || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match');
        return;
    }
    
    if (!termsAccepted) {
        showNotification('Please accept the Terms & Conditions');
        return;
    }
    
    // Create account
    const userData = {
        name: name,
        email: email,
        phone: phone,
        signupTime: new Date().toISOString()
    };
    
    // Store user data
    localStorage.setItem('anupamUser', JSON.stringify(userData));
    currentUser = userData;
    
    // Update UI
    updateLoginStatus();
    showNotification(`Welcome to Anupam World, ${userData.name}!`);
    goHome();
}

// Function to toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(inputId === 'login-password' ? 'password-icon' : 'password-icon-signup');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈';
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
    }
}

// Function to handle social login
function handleSocialLogin(provider) {
    showNotification(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login will be available soon!`);
}

// Function to show forgot password
function showForgotPassword() {
    const email = prompt('Enter your email address to reset password:');
    if (email) {
        showNotification(`Password reset instructions sent to ${email}`);
    }
}

// Function to show terms and conditions
function showTerms() {
    alert('Terms & Conditions:\n\n1. Use of this website is subject to our privacy policy\n2. All purchases are subject to our return policy\n3. We reserve the right to refuse service\n4. All prices are subject to change without notice');
}

// Function to update login status in header
function updateLoginStatus() {
    // This function would update the header to show user info instead of login button
    if (currentUser) {
        // Find and update the login link
        const loginLink = document.querySelector('a[onclick="loadLoginPage()"]');
        if (loginLink) {
            loginLink.innerHTML = `👤 ${currentUser.name}`;
            loginLink.setAttribute('onclick', 'showUserMenu()');
        }
    }
}

// Function to show user menu
function showUserMenu() {
    if (currentUser) {
        const choice = confirm(`Hello ${currentUser.name}!\n\nWould you like to logout?`);
        if (choice) {
            handleLogout();
        }
    }
}

// Function to handle logout
function handleLogout() {
    localStorage.removeItem('anupamUser');
    currentUser = null;
    showNotification('Logged out successfully');
    
    // Reset header
    const userLink = document.querySelector('a[onclick="showUserMenu()"]');
    if (userLink) {
        userLink.innerHTML = '👤 Login';
        userLink.setAttribute('onclick', 'loadLoginPage()');
    }
}

// Initialize login status on page load
document.addEventListener('DOMContentLoaded', function() {
    if (currentUser) {
        updateLoginStatus();
    }
});

function toggleCart(id, name, price) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
        // Remove from cart
        cart.splice(index, 1);
        showNotification(`${name} removed from cart!`);
    } else {
        // Add to cart
        cart.push({id, name, price, quantity: 1});
        showNotification(`${name} added to cart!`);
    }
    localStorage.setItem('anupamCart', JSON.stringify(cart));
    updateCounters();
    
    // If cart page is currently displayed, refresh it
    const currentContent = document.getElementById('main-content').innerHTML;
    if (currentContent.includes('My Cart')) {
        document.getElementById('cart-items').innerHTML = generateCartItems();
        updateCartTotal();
    }
    
    // Update cart button colors on product cards
    updateCartButtons();
}
// Function to load cart page
function loadCartPage() {
    const cartPageHTML = `
        <div class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>My Cart</h2>
                    <p>Review your selected items</p>
                </div>
                
                <div id="cart-items">
                    ${generateCartItems()}
                </div>
                
                ${cart.length > 0 ? `
                    <div class="cart-summary">
                        <div class="cart-total">
                            <h3>Order Summary</h3>
                            <div class="total-row">
                                <span>Subtotal:</span>
                                <span id="cart-subtotal">₹0</span>
                            </div>
                            <div class="total-row">
                                <span>Delivery:</span>
                                <span style="color: #28a745;">Free</span>
                            </div>
                            <div class="total-row final-total">
                                <span>Total:</span>
                                <span id="cart-total">₹0</span>
                            </div>
                            <button class="btn-checkout" onclick="proceedToCheckout()">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.getElementById('main-content').innerHTML = cartPageHTML;
    if (cart.length > 0) {
        updateCartTotal();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Function to generate cart items HTML
function generateCartItems() {
    if (cart.length === 0) {
        return `
            <div class="empty-cart" style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 4rem; margin-bottom: 20px; color: #cbd5e0;">🛒</div>
                <h3 style="color: #4a5568; margin-bottom: 15px;">Your cart is empty</h3>
                <p style="color: #718096; margin-bottom: 30px;">Add some items to get started</p>
                <button class="btn-primary" onclick="goHome()">Start Shopping</button>
            </div>
        `;
    }
    
    return `
        <div class="cart-items-list">
            ${cart.map(item => generateCartItemCard(item)).join('')}
        </div>
    `;
}

// Function to generate individual cart item card
function generateCartItemCard(item) {
    // Find the full product details from the database
    let fullProduct = null;
    Object.values(productDatabase).forEach(category => {
        if (category.products) {
            const found = category.products.find(p => p.id === item.id);
            if (found) fullProduct = found;
        }
    });
    
    if (!fullProduct) {
        fullProduct = { ...item, icon: '🛋️', category: 'Product', description: 'Premium furniture item' };
    }
    
    const quantity = item.quantity || 1;
    const totalPrice = fullProduct.price * quantity;
    
    return `
        <div class="cart-item-card">
            <div class="cart-item-image">
                ${fullProduct.icon}
            </div>
            <div class="cart-item-info">
                <span class="cart-item-category">${fullProduct.category}</span>
                <h3 class="cart-item-name">${fullProduct.name}</h3>
                <p class="cart-item-description">${fullProduct.description}</p>
                <div class="cart-item-price">₹${fullProduct.price.toLocaleString()}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${quantity - 1})">-</button>
                    <span class="quantity-display">${quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${quantity + 1})">+</button>
                </div>
                <div class="item-total">₹${totalPrice.toLocaleString()}</div>
                <button class="remove-item-btn" onclick="toggleCart('${item.id}', '${fullProduct.name}', ${fullProduct.price}); loadCartPage();">
                    🗑️
                </button>
            </div>
        </div>
    `;
}

// Function to update item quantity
function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
        // Remove item if quantity is 0 or negative
        const index = cart.findIndex(item => item.id === id);
        if (index !== -1) {
            const item = cart[index];
            cart.splice(index, 1);
            showNotification(`${item.name} removed from cart!`);
        }
    } else {
        // Update quantity
        const index = cart.findIndex(item => item.id === id);
        if (index !== -1) {
            cart[index].quantity = newQuantity;
            showNotification(`Quantity updated!`);
        }
    }
    
    localStorage.setItem('anupamCart', JSON.stringify(cart));
    updateCounters();
    
    // Refresh cart page
    document.getElementById('cart-items').innerHTML = generateCartItems();
    updateCartTotal();
}

// Function to update cart total
function updateCartTotal() {
    const subtotal = cart.reduce((total, item) => {
        // Find product price
        let price = item.price;
        Object.values(productDatabase).forEach(category => {
            if (category.products) {
                const found = category.products.find(p => p.id === item.id);
                if (found) price = found.price;
            }
        });
        return total + (price * (item.quantity || 1));
    }, 0);
    
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `₹${subtotal.toLocaleString()}`;
    }
    if (totalElement) {
        totalElement.textContent = `₹${subtotal.toLocaleString()}`;
    }
}

// Function to proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => {
        let price = item.price;
        Object.values(productDatabase).forEach(category => {
            if (category.products) {
                const found = category.products.find(p => p.id === item.id);
                if (found) price = found.price;
            }
        });
        return sum + (price * (item.quantity || 1));
    }, 0);
    
    showNotification(`Proceeding to checkout with total: ₹${total.toLocaleString()}`);
    // Here you can add actual checkout logic
}

// Function to update cart button colors across the site
function updateCartButtons() {
    document.querySelectorAll('.btn-add-cart').forEach(button => {
        const onclick = button.getAttribute('onclick');
        if (onclick) {
            const idMatch = onclick.match(/toggleCart\('([^']+)'/);
            if (idMatch) {
                const productId = idMatch[1];
                const isInCart = cart.some(item => item.id === productId);
                button.style.background = isInCart ? '#dc3545' : 'linear-gradient(135deg, #4a90e2, #2c5282)';
                button.textContent = isInCart ? 'REMOVE FROM CART' : 'ADD TO CART';
            }
        }
    });
}


function toggleWishlist(id, name, price) {
    const index = wishlist.findIndex(item => item.id === id);
    if (index !== -1) {
        // Remove from wishlist
        wishlist.splice(index, 1);
        showNotification(`${name} removed from wishlist!`);
    } else {
        // Add to wishlist
        wishlist.push({id, name, price});
        showNotification(`${name} added to wishlist!`);
    }
    localStorage.setItem('anupamWishlist', JSON.stringify(wishlist));
    updateCounters();
    
    // If wishlist page is currently displayed, refresh it
    const currentContent = document.getElementById('main-content').innerHTML;
    if (currentContent.includes('My Wishlist')) {
        document.getElementById('wishlist-items').innerHTML = generateWishlistItems();
    }
    
    // Update wishlist button colors on product cards
    updateWishlistButtons();
}
// Function to load wishlist page
function loadWishlistPage() {
    const wishlistPageHTML = `
        <div class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>My Wishlist</h2>
                    <p>Items you've saved for later</p>
                </div>
                
                <div id="wishlist-items">
                    ${generateWishlistItems()}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('main-content').innerHTML = wishlistPageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Function to generate wishlist items HTML
function generateWishlistItems() {
    if (wishlist.length === 0) {
        return `
            <div class="empty-wishlist" style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 4rem; margin-bottom: 20px; color: #cbd5e0;">💔</div>
                <h3 style="color: #4a5568; margin-bottom: 15px;">Your wishlist is empty</h3>
                <p style="color: #718096; margin-bottom: 30px;">Start adding items you love to see them here</p>
                <button class="btn-primary" onclick="goHome()">Continue Shopping</button>
            </div>
        `;
    }
    
    return `
        <div class="products-grid">
            ${wishlist.map(item => generateWishlistItemCard(item)).join('')}
        </div>
    `;
}

// Function to generate individual wishlist item card
function generateWishlistItemCard(item) {
    // Find the full product details from the database
    let fullProduct = null;
    Object.values(productDatabase).forEach(category => {
        if (category.products) {
            const found = category.products.find(p => p.id === item.id);
            if (found) fullProduct = found;
        }
    });
    
    if (!fullProduct) {
        fullProduct = { ...item, icon: '🛋️', category: 'Product', description: 'Premium furniture item' };
    }
    
    const isInCart = cart.some(cartItem => cartItem.id === item.id);
    
    return `
        <div class="product-card">
            <div class="product-image">
                ${fullProduct.icon}
            </div>
            <div class="product-info">
                <span class="product-category">${fullProduct.category}</span>
                <h3 class="product-name">${fullProduct.name}</h3>
                <p class="product-description">${fullProduct.description}</p>
                <div class="product-price">
                    ${fullProduct.originalPrice ? 
                        `<span class="product-original-price">₹${fullProduct.originalPrice.toLocaleString()}</span>` 
                        : ''
                    }
                    ₹${fullProduct.price.toLocaleString()}
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart('${fullProduct.id}', '${fullProduct.name}', ${fullProduct.price})" 
                            ${isInCart ? 'disabled' : ''}>
                        ${isInCart ? 'IN CART' : 'ADD TO CART'}
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist('${fullProduct.id}', '${fullProduct.name}', ${fullProduct.price}); loadWishlistPage();" 
                            style="color: #ff4757;">
                        ♥
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to update wishlist button colors across the site
function updateWishlistButtons() {
    document.querySelectorAll('.btn-wishlist').forEach(button => {
        const onclick = button.getAttribute('onclick');
        if (onclick) {
            const idMatch = onclick.match(/toggleWishlist\('([^']+)'/);
            if (idMatch) {
                const productId = idMatch[1];
                const isInWishlist = wishlist.some(item => item.id === productId);
                button.style.color = isInWishlist ? '#ff4757' : '#4a90e2';
                button.innerHTML = isInWishlist ? '♥' : '♡';
            }
        }
    });
}


// Function to refresh the current product page to update button states
function refreshCurrentProductPage() {
    const currentURL = window.location.hash;
    if (currentURL && document.querySelector('.product-page')) {
        // Re-render the product cards with updated states
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            const productName = card.querySelector('.product-name').textContent;
            // Find the product in database and re-render the card
            for (let category in productDatabase) {
                const product = productDatabase[category].products.find(p => p.name === productName);
                if (product) {
                    card.outerHTML = createProductCard(product);
                    break;
                }
            }
        });
    }
}

// Update cart and wishlist counters
function updateCounters() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = wishlist.length;
    
    document.getElementById('cart-counter').textContent = cartCount;
    document.getElementById('wishlist-counter').textContent = wishlistCount;
}

// Homepage content getter
function getHomepageContent() {
    return `
        <!-- Hero Section -->
        <section class="hero">
            <div class="container">
                <div class="hero-content">
                    <h1 id="heroTitle">Of Myths and Memories</h1>
                    <p id="heroSubtitle">A piece of folklore reflecting emotion to do the talking.</p>
                    <div class="hero-actions">
                        <span style="color: rgba(255,255,255,0.8); margin-right: 20px;">Ready Rattan<br>to Ship Collection</span>
                        <a href="#collections" class="btn-primary" onclick="scrollToSection('collections')">SHOP NOW</a>
                    </div>
                </div>
            </div>
            <div class="hero-nav">
                <span id="slide-counter">01 —— 04</span>
                <div class="nav-arrows">
                    <div class="nav-arrow" onclick="changeHero(-1)">‹</div>
                    <div class="nav-arrow" onclick="changeHero(1)">›</div>
                </div>
            </div>
        </section>

        <!-- Collections Section -->
        <section id="collections" class="collections">
            <div class="container">
                <div class="section-header">
                    <h2>Featured Collections</h2>
                    <p>Discover our carefully curated collections of modern furniture and artisan pieces</p>
                </div>
                <div class="collections-grid">
                    <div class="collection-card" onclick="loadProductPage('bedroom')">
                        <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect fill='%23f8f8f8' width='400' height='500'/><circle fill='%23e0e0e0' cx='200' cy='200' r='80'/><rect fill='%23d0d0d0' x='120' y='300' width='160' height='100' rx='10'/></svg>" alt="Bedroom Collection">
                        <div class="collection-overlay">
                            <div class="collection-badge">● Bedroom</div>
                            <div>
                                <h3 class="collection-title">Bed Room</h3>
                            </div>
                        </div>
                    </div>
                    <div class="collection-card" onclick="loadProductPage('special')">
                        <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect fill='%23f5f5f5' width='400' height='500'/><rect fill='%23333' x='50' y='100' width='300' height='200' rx='5'/><rect fill='%23666' x='80' y='320' width='240' height='80' rx='3'/></svg>" alt="Special Collection">
                        <div class="collection-overlay">
                            <div class="collection-badge">● Latest Edition</div>
                            <div>
                                <h3 class="collection-title">Special Collection</h3>
                            </div>
                        </div>
                    </div>
                    <div class="collection-card" onclick="loadProductPage('living-room')">
                        <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect fill='%23f9f9f9' width='400' height='500'/><rect fill='%23e8e8e8' x='50' y='150' width='300' height='120' rx='8'/><rect fill='%23ddd' x='100' y='290' width='200' height='60' rx='5'/></svg>" alt="Living Room">
                        <div class="collection-overlay">
                            <div class="collection-badge">● Living Room</div>
                            <div>
                                <h3 class="collection-title">Living Room</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section class="features">
            <div class="container">
                <div class="section-header">
                    <h2>Why Choose Anupam World?</h2>
                    <p>Experience luxury shopping with our premium services and quality guarantee</p>
                </div>
                <div class="features-grid">
                    <div class="feature">
                        <div class="feature-icon">🚚</div>
                        <h3>Free Pan-India Shipping</h3>
                        <p>Complimentary shipping across India on all orders. Fast and secure delivery to your doorstep.</p>
                    </div>
                    <div class="feature">
                        <div class="feature-icon">🎨</div>
                        <h3>Free Design Services</h3>
                        <p>Expert interior design consultation to help you create the perfect space with our furniture.</p>
                    </div>
                    <div class="feature">
                        <div class="feature-icon">⚡</div>
                        <h3>Ready to Ship</h3>
                        <p>Selected items available for immediate dispatch. Get your furniture faster than ever.</p>
                    </div>
                    <div class="feature">
                        <div class="feature-icon">🏆</div>
                        <h3>Artisan Quality</h3>
                        <p>Handcrafted pieces by skilled artisans using premium materials and traditional techniques.</p>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// OWNER FUNCTION TO ADD NEW PRODUCTS TO 'NEW' COLLECTION
function addNewProductToNewCollection(product) {
    if (!productDatabase['new']) {
        productDatabase['new'] = {
            title: 'New Arrivals',
            description: 'Latest additions to our premium furniture collection',
            products: []
        };
    }
    productDatabase['new'].products.push(product);
    showNotification(`New product '${product.name}' added to New Arrivals!`);
    
    // Save to localStorage to persist across sessions
    localStorage.setItem('anupamProducts', JSON.stringify(productDatabase));
}

// Owner Panel Function
function showOwnerPanel() {
    const ownerPanelHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Owner Panel - Add New Product</h2>
                    <p>Add new products to the New Arrivals collection</p>
                </div>

                <div class="owner-panel">
                    <form class="owner-form" onsubmit="handleAddProduct(event)">
                        <div class="form-group">
                            <label for="product-id">Product ID:</label>
                            <input type="text" id="product-id" name="id" required placeholder="e.g., new3">
                        </div>
                        
                        <div class="form-group">
                            <label for="product-name">Product Name:</label>
                            <input type="text" id="product-name" name="name" required placeholder="e.g., Ultra Comfort Sofa">
                        </div>
                        
                        <div class="form-group">
                            <label for="product-price">Price (₹):</label>
                            <input type="number" id="product-price" name="price" required placeholder="e.g., 99999">
                        </div>
                        
                        <div class="form-group">
                            <label for="product-original-price">Original Price (Optional):</label>
                            <input type="number" id="product-original-price" name="originalPrice" placeholder="e.g., 149999">
                        </div>
                        
                        <div class="form-group">
                            <label for="product-category">Category:</label>
                            <select id="product-category" name="category" required>
                                <option value="">Select Category</option>
                                <option value="New Arrival">New Arrival</option>
                                <option value="Luxury Sofa">Luxury Sofa</option>
                                <option value="Premium Mattress">Premium Mattress</option>
                                <option value="Bedroom Set">Bedroom Set</option>
                                <option value="Home Decor">Home Decor</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="product-icon">Icon (Emoji):</label>
                            <select id="product-icon" name="icon" required>
                                <option value="">Select Icon</option>
                                <option value="🛋️">🛋️ Sofa</option>
                                <option value="🛏️">🛏️ Bed/Mattress</option>
                                <option value="🪑">🪑 Chair</option>
                                <option value="🏠">🏠 Furniture</option>
                                <option value="💡">💡 Lighting</option>
                                <option value="🏺">🏺 Decor</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="product-description">Description:</label>
                            <textarea id="product-description" name="description" rows="3" required placeholder="Describe the product features and benefits..."></textarea>
                        </div>
                        
                        <button type="submit" class="btn-add-cart" style="width: 200px;">Add Product</button>
                    </form>
                </div>
                
                <div class="section-header" style="margin-top: 60px;">
                    <h3>Current New Arrivals</h3>
                </div>
                
                <div class="products-grid">
                    ${productDatabase['new'] ? productDatabase['new'].products.map(product => createProductCard(product)).join('') : '<p>No products in New Arrivals yet.</p>'}
                </div>
            </div>
        </section>
    `;

    document.getElementById('main-content').innerHTML = ownerPanelHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle adding new product
function handleAddProduct(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const product = {
        id: formData.get('id'),
        name: formData.get('name'),
        price: parseInt(formData.get('price')),
        originalPrice: formData.get('originalPrice') ? parseInt(formData.get('originalPrice')) : null,
        category: formData.get('category'),
        icon: formData.get('icon'),
        description: formData.get('description')
    };
    
    // Check if product ID already exists
    if (productDatabase['new'] && productDatabase['new'].products.some(p => p.id === product.id)) {
        showNotification('Product ID already exists! Please use a different ID.');
        return;
    }
    
    addNewProductToNewCollection(product);
    
    // Clear form and refresh panel
    event.target.reset();
    showOwnerPanel();
}

// Load products from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedProducts = localStorage.getItem('anupamProducts');
    if (savedProducts) {
        const savedData = JSON.parse(savedProducts);
        if (savedData['new']) {
            productDatabase['new'] = savedData['new'];
        }
    }
});

// Utility functions
function showAlert(message) {
    alert(`${message} section coming soon!\n\nWe're working on bringing you the best ${message.toLowerCase()} experience. Stay tuned!`);
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4a90e2, #2c5282);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 8px 25px rgba(74, 144, 226, 0.3);
        animation: slideInFromRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutToRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInFromRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutToRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Placeholder functions for other features (same as original)
// Enhanced service functions
function showContact() {
    const contactPageHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Contact Information</h2>
                    <p>Get in touch with us for any inquiries or support</p>
                </div>

                <div style="max-width: 1000px; margin: 0 auto;">
                    
                    <!-- Contact Form -->
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 40px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1); margin: 40px 0;">
                        <h3 style="color: #2c5282; margin-bottom: 30px; font-size: 1.5rem;">Contact Information</h3>
                        
                        <form style="display: grid; gap: 20px;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <input type="text" placeholder="First Name*" style="padding: 15px; border: 2px solid #e6f3ff; border-radius: 8px; font-size: 16px; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#4a90e2'" onblur="this.style.borderColor='#e6f3ff'">
                                <input type="text" placeholder="Last Name" style="padding: 15px; border: 2px solid #e6f3ff; border-radius: 8px; font-size: 16px; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#4a90e2'" onblur="this.style.borderColor='#e6f3ff'">
                            </div>
                            
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <input type="email" placeholder="Email*" style="padding: 15px; border: 2px solid #e6f3ff; border-radius: 8px; font-size: 16px; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#4a90e2'" onblur="this.style.borderColor='#e6f3ff'">
                                <input type="tel" placeholder="Mobile*" style="padding: 15px; border: 2px solid #e6f3ff; border-radius: 8px; font-size: 16px; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#4a90e2'" onblur="this.style.borderColor='#e6f3ff'">
                            </div>
                            
                            <textarea placeholder="Message*" rows="5" style="padding: 15px; border: 2px solid #e6f3ff; border-radius: 8px; font-size: 16px; outline: none; resize: vertical; transition: border-color 0.3s;" onfocus="this.style.borderColor='#4a90e2'" onblur="this.style.borderColor='#e6f3ff'"></textarea>
                            
                            <button type="submit" style="background: linear-gradient(135deg, #1e2833, #2c5282); color: white; padding: 15px 30px; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; justify-self: center; width: 150px;" onclick="submitContactForm(event)">Send</button>
                        </form>
                    </div>

                    <!-- Contact with Us Section -->
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 40px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1); margin: 40px 0;">
                        <h3 style="color: #2c5282; margin-bottom: 30px; font-size: 1.5rem;">Contact with Us on</h3>
                        
                        <div style="display: flex; justify-content: center; gap: 30px; flex-wrap: wrap;">
                            <a href="https://www.facebook.com/anupamworld" target="_blank" style="width: 60px; height: 60px; background: linear-gradient(135deg, #1877f2, #165ed4); border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; color: white; font-size: 24px; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(24, 119, 242, 0.3);" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">📘</a>
                            
                            <a href="https://www.youtube.com/@anupamworld" target="_blank" style="width: 60px; height: 60px; background: linear-gradient(135deg, #ff0000, #cc0000); border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; color: white; font-size: 24px; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(255, 0, 0, 0.3);" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">📺</a>
                            
                            <a href="https://www.instagram.com/anupam_world_official" target="_blank" style="width: 60px; height: 60px; background: linear-gradient(135deg, #e4405f, #bc2a8d, #fccc63, #fbad50); border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; color: white; font-size: 24px; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(228, 64, 95, 0.3);" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">📷</a>
                        </div>
                    </div>

                    <!-- Store Locations -->
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; margin: 40px 0;">
                        
                        <!-- Mumbai Store -->
                        <div class="product-card">
                            <div class="product-image" style="background: linear-gradient(135deg, #4a90e2, #2c5282); color: white; font-size: 2rem;">🏪</div>
                            <div class="product-info">
                                <span class="product-category">Store Location</span>
                                <h3 class="product-name">Mumbai</h3>
                                <p class="product-description" style="line-height: 1.8;">
                                    693/1 ITPL, main road, Whitefield<br>
                                    Hood1<br>
                                    Mumbai<br><br>
                                    📞 +91 9372328479<br>
                                    📧 help@anupamworld.com
                                </p>
                            </div>
                        </div>

                    </div>

                    <!-- Quick Contact Options -->
                    <div style="background: linear-gradient(135deg, #f0f8ff, #e6f3ff); padding: 40px; border-radius: 20px; text-align: center; margin: 40px 0;">
                        <h3 style="color: #2c5282; margin-bottom: 20px;">Quick Contact Options</h3>
                        <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                            <a href="tel:+919372328479" style="background: linear-gradient(135deg, #25d366, #128c7e); color: white; padding: 15px 25px; text-decoration: none; border-radius: 25px; font-weight: 600; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">📞 Call Now</a>
                            <a href="https://wa.me/919372328479" target="_blank" style="background: linear-gradient(135deg, #25d366, #128c7e); color: white; padding: 15px 25px; text-decoration: none; border-radius: 25px; font-weight: 600; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">💬 WhatsApp</a>
                            <a href="mailto:help@anupamworld.com" style="background: linear-gradient(135deg, #4a90e2, #2c5282); color: white; padding: 15px 25px; text-decoration: none; border-radius: 25px; font-weight: 600; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">📧 Email</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    `;

    document.getElementById('main-content').innerHTML = contactPageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showSizeGuide() {
    const sizeGuidePageHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Size Guide</h2>
                    <p>Complete measurements guide to help you choose the perfect furniture for your space</p>
                </div>

                <div style="max-width: 1200px; margin: 0 auto;">
                    
                    <!-- Sofa Sizes Table -->
                    <div style="margin: 40px 0; background: rgba(255, 255, 255, 0.9); padding: 30px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1);">
                        <h3 style="color: #2c5282; margin-bottom: 20px; text-align: center;">🛋️ Sofa Dimensions</h3>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                                <thead>
                                    <tr style="background: linear-gradient(135deg, #4a90e2, #2c5282); color: white;">
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: left;">Sofa Type</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Length (cm)</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Depth (cm)</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Height (cm)</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Seating Capacity</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Room Size Needed</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">2-Seater Sofa</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">145-160</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">80-90</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">85-95</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2 People</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">3m × 3m</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">3-Seater Sofa</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">180-220</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">80-90</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">85-95</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">3 People</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">3.5m × 3m</td>
                                    </tr>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">L-Shape Sofa</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">240-280</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">160-180</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">85-95</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">5-6 People</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">4m × 4m</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Sectional Sofa</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">300-400</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">200-250</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">85-95</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">7-8 People</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">5m × 4m</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Bed & Mattress Sizes Table -->
                    <div style="margin: 40px 0; background: rgba(255, 255, 255, 0.9); padding: 30px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1);">
                        <h3 style="color: #2c5282; margin-bottom: 20px; text-align: center;">🛏️ Bed & Mattress Sizes</h3>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                                <thead>
                                    <tr style="background: linear-gradient(135deg, #4a90e2, #2c5282); color: white;">
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: left;">Bed Size</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Length (cm)</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Width (cm)</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Imperial Size</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Best For</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Room Size</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Single Bed</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">190</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">90</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">6'3" × 3'</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Kids/Single Person</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2.5m × 3m</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Double Bed</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">190</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">135</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">6'3" × 4'6"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Couple</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">3m × 3.5m</td>
                                    </tr>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Queen Bed</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">200</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">150</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">6'6" × 5'</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Couple + Child</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">3.5m × 3.5m</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">King Bed</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">200</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">180</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">6'6" × 6'</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Luxury/Large Family</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">4m × 4m</td>
                                    </tr>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Super King</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">200</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">200</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">6'6" × 6'6"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Ultimate Luxury</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">4.5m × 4.5m</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>     

                    <!-- Pillow & Cushion Sizes Table -->
                    <div style="margin: 40px 0; background: rgba(255, 255, 255, 0.9); padding: 30px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1);">
                        <h3 style="color: #2c5282; margin-bottom: 20px; text-align: center;">🛏️ Pillow & Cushion Sizes</h3>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                                <thead>
                                    <tr style="background: linear-gradient(135deg, #4a90e2, #2c5282); color: white;">
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: left;">Type</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Dimensions (cm)</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Imperial Size</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Use Case</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Recommended Quantity</th>
                                        <th style="padding: 15px; border: 1px solid #ddd; text-align: center;">Fill Material</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Standard Pillow</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">50 × 75</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">20" × 30"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Sleeping</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2 per person</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Memory Foam/Down</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">King Pillow</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">50 × 90</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">20" × 36"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">King/Queen Beds</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2-4 pillows</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Premium Down</td>
                                    </tr>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Euro Pillow</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">65 × 65</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">26" × 26"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Back Support/Decor</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2-3 pillows</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Firm Foam</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Standard Cushion</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">45 × 45</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">18" × 18"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Sofa/Chair Decor</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2-4 per sofa</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Polyester Fill</td>
                                    </tr>
                                    <tr style="background: #f8fbff;">
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Large Cushion</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">60 × 60</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">24" × 24"</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Floor/Accent</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">1-2 pieces</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Bean Fill/Foam</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #ddd; font-weight: 500;">Bolster Cushion</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">50 × 20 ⌀</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">20" × 8" ⌀</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Arm Support/Decor</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">2 per sofa</td>
                                        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">Firm Foam</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Measurement -->
                        <div style="text-align: center; margin-top: 30px; padding: 30px; background: #f0f8ff; border-radius: 15px;">
                            <h4 style="color: #2c5282; margin-bottom: 15px;">Need Help with Measurements?</h4>
                            <p style="margin-bottom: 20px;">Our experts provide FREE home measurement service</p>
                            <button class="btn-add-cart" onclick="bookService('measurement')" style="padding: 15px 40px;">Book Free Measurement Visit</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    document.getElementById('main-content').innerHTML = sizeGuidePageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


function showFAQs() {
    const faqPageHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Frequently Asked Questions</h2>
                    <p>Find answers to common questions about our products and services</p>
                </div>

                <div style="max-width: 1000px; margin: 0 auto;">
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 40px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1); margin: 40px 0;">
                        <div style="display: grid; gap: 30px;">
                            
                            <div style="border-left: 4px solid #4a90e2; padding-left: 20px;">
                                <h4 style="color: #2c5282; margin-bottom: 10px;">How long does delivery take?</h4>
                                <p>Metro cities: 5-7 days, Tier-2 cities: 7-10 days, Remote areas: 10-15 days. Ready-to-ship items arrive in 2-3 days.</p>
                            </div>

                            <div style="border-left: 4px solid #4a90e2; padding-left: 20px;">
                                <h4 style="color: #2c5282; margin-bottom: 10px;">Is installation included?</h4>
                                <p>Yes! Professional installation is completely FREE with every furniture purchase. Our certified technicians handle assembly and setup.</p>
                            </div>

                            <div style="border-left: 4px solid #4a90e2; padding-left: 20px;">
                                <h4 style="color: #2c5282; margin-bottom: 10px;">What about warranty coverage?</h4>
                                <p>We offer comprehensive warranty: 10 years structural, 5 years mechanisms, 3 years fabric. Best in the industry!</p>
                            </div>

                            <div style="border-left: 4px solid #4a90e2; padding-left: 20px;">
                                <h4 style="color: #2c5282; margin-bottom: 10px;">Can I return if not satisfied?</h4>
                                <p>Absolutely! 30-day no-questions-asked return policy. Free pickup and full refund guaranteed.</p>
                            </div>

                            <div style="border-left: 4px solid #4a90e2; padding-left: 20px;">
                                <h4 style="color: #2c5282; margin-bottom: 10px;">Do you offer EMI options?</h4>
                                <p>Yes, we have EMI partnerships with major banks and financial institutions. 0% EMI available on select products.</p>
                            </div>

                        </div>
                        
                        <div style="text-align: center; margin-top: 40px; padding: 30px; background: #f0f8ff; border-radius: 15px;">
                            <h4 style="color: #2c5282; margin-bottom: 15px;">Still Have Questions?</h4>
                            <p style="margin-bottom: 20px;">Our customer service team is here to help you</p>
                            <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                                <a href="tel:+919372328479" class="btn-add-cart" style="padding: 10px 20px;">Call Us</a>
                                <a href="https://wa.me/9372328479" class="btn-add-cart" target="_blank" style="padding: 10px 20px;">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    document.getElementById('main-content').innerHTML = faqPageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showPrivacy() {
    const privacyPageHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Privacy Policy</h2>
                    <p>How we protect and handle your personal information</p>
                </div>

                <div style="max-width: 1000px; margin: 0 auto;">
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 40px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1);">
                        <div style="display: grid; gap: 30px;">
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Data Collection</h4>
                                <p>We collect only necessary information for order processing, delivery, and customer service. This includes name, contact details, delivery address, and payment information (securely encrypted).</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Data Protection</h4>
                                <p>Your data is protected with SSL encryption, secure servers with 24/7 monitoring, limited access to authorized personnel, and regular security audits. We comply with all Indian data protection laws.</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">How We Use Your Data</h4>
                                <p>We use your information for order processing, customer service, product recommendations, and quality improvements. Marketing communications only with your explicit consent.</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Your Rights</h4>
                                <p>You can access your data anytime, update information, delete your account, opt-out of marketing emails, and file complaints with authorities.</p>
                            </div>
                        </div>
                        
                        <div style="text-align: center; margin-top: 40px; padding: 30px; background: #f0f8ff; border-radius: 15px;">
                            <h4 style="color: #2c5282; margin-bottom: 15px;">Still Have Questions?</h4>
                            <p style="margin-bottom: 20px;">Our customer service team is here to help you</p>
                            <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                                <a href="tel:+919372328479" class="btn-add-cart" style="padding: 10px 20px;">Call Us</a>
                                <a href="https://wa.me/9372328479" class="btn-add-cart" target="_blank" style="padding: 10px 20px;">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    document.getElementById('main-content').innerHTML = privacyPageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showTerms() {
    const termsPageHTML = `
        <section class="product-page">
            <div class="container">
                <button class="back-button" onclick="goHome()">← Back to Home</button>
                
                <div class="section-header">
                    <h2>Terms of Service</h2>
                    <p>Terms and conditions for using Anupam World services</p>
                </div>

                <div style="max-width: 1000px; margin: 0 auto;">
                    <div style="background: rgba(255, 255, 255, 0.9); padding: 40px; border-radius: 20px; box-shadow: 0 15px 40px rgba(74, 144, 226, 0.1);">
                        <div style="display: grid; gap: 30px;">
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Payment Terms</h4>
                                <p>Full payment required before delivery. EMI options available through partner banks. Cash on Delivery up to ₹50,000. All major credit/debit cards, UPI, and net banking accepted.</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Delivery Terms</h4>
                                <p>Delivery timelines are estimates. Customer must be available for scheduled delivery. Standard delivery includes ground floor only. Installation and additional services may have separate charges.</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Return & Exchange</h4>
                                <p>30-day return policy on all standard items. Items must be in original condition. Custom-made furniture is non-returnable. Exchange subject to product availability.</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Warranty Terms</h4>
                                <p>Warranty coverage starts from delivery date. Covers manufacturing defects only. User damage, normal wear and tear not covered. Original invoice required for all warranty claims.</p>
                            </div>
                            
                            <div>
                                <h4 style="color: #2c5282; margin-bottom: 15px;">Limitations</h4>
                                <p>Force majeure events excluded from liability. Customer misuse not covered. Normal wear and tear expected. Color variations may occur due to display settings.</p>
                            </div>
                        </div>
                        
                        <div style="text-align: center; margin-top: 40px; padding: 30px; background: #f0f8ff; border-radius: 15px;">
                            <h4 style="color: #2c5282; margin-bottom: 15px;">Still Have Questions?</h4>
                            <p style="margin-bottom: 20px;">Our customer service team is here to help you</p>
                            <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                                <a href="tel:+919372328479" class="btn-add-cart" style="padding: 10px 20px;">Call Us</a>
                                <a href="https://wa.me/9372328479" class="btn-add-cart" target="_blank" style="padding: 10px 20px;">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    document.getElementById('main-content').innerHTML = termsPageHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add this service booking function
function bookService(serviceType) {
    showNotification(`${serviceType.charAt(0).toUpperCase() + serviceType.slice(1).replace('-', ' ')} booking request sent! Our team will contact you within 24 hours.`);
    // In a real application, this would make an API call to book the service
}
