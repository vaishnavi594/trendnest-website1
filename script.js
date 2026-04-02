/* SPLASH SCREEN ANIMATION */
setTimeout(() => {
    const splash = document.getElementById("splash");
    const app = document.getElementById("app");

    splash.style.animation = 'splashFadeOut 0.8s ease-out forwards';

    setTimeout(() => {
        splash.style.display = "none";
        app.style.display = "block";
        app.style.animation = 'appFadeIn 0.8s ease-out';
    }, 800);
}, 2000);

/* NAVIGATION WITH ANIMATIONS */
function goToShop() {
    switchPage("shop");
    updateNavButtons('shop');
    renderProducts();
}

function goHome() {
    switchPage("home");
    updateNavButtons('home');
}

function goToCart() {
    switchPage("cart");
    renderCart();
    updateNavButtons('cart');
}

function goToWishlist() {
    switchPage("wishlist");
    renderWishlist();
    updateNavButtons('wishlist');
}

function switchPage(pageId) {
    // Add exit animation to current page
    const currentPage = document.querySelector('.page.active');
    if (currentPage) {
        currentPage.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
            document.getElementById(pageId).classList.add("active");
            // Add entrance animation to new page
            setTimeout(() => {
                const activePage = document.querySelector('.page.active');
                if (activePage) {
                    activePage.style.animation = 'slideIn 0.6s ease-out';
                }
            }, 200);
        }, 150);
    } else {
        document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
        document.getElementById(pageId).classList.add("active");
    }
}

function updateNavButtons(activePage) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.nav-btn[onclick*="${activePage}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

/* SCROLL TO ABOUT FUNCTION */
function scrollToAbout() {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
}

/* CART SYSTEM */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Product data
const products = [
    { id: 1, name: "Oversized T-Shirt", price: 499, image: "otsimages.jpeg", category: "tops", rating: 5, reviews: 24, description: "Comfortable oversized t-shirt perfect for casual wear" },
    { id: 2, name: "Hoodie", price: 999, image: "hoodie.webp", category: "outerwear", rating: 4, reviews: 18, description: "Cozy hoodie perfect for chilly days" },
    { id: 3, name: "Cargo Pants", price: 1199, image: "cargo.jpeg", category: "bottoms", rating: 5, reviews: 32, description: "Stylish cargo pants with multiple pockets" },
    { id: 4, name: "Crop Top", price: 399, image: "crop.jpeg", category: "tops", rating: 4, reviews: 15, description: "Trendy crop top for a stylish look" },
    { id: 5, name: "Denim Jacket", price: 1499, image: "denim.webp", category: "outerwear", rating: 5, reviews: 45, description: "Classic denim jacket that never goes out of style" }
];

function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);

    if(existing){
        existing.quantity++;
    } else {
        cart.push({name, price, quantity:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showToast("Added to Cart 🛒");
    updateCartCount();
    updateWishlistCount();
}

/* UPDATE CART COUNT */
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? "inline-block" : "none";
}

/* UPDATE WISHLIST COUNT */
function updateWishlistCount() {
    const wishlistCount = document.getElementById("wishlist-count");
    wishlistCount.textContent = wishlist.length;
    wishlistCount.style.display = wishlist.length > 0 ? "inline-block" : "none";
}

/* RENDER CART */
function renderCart() {
    let container = document.getElementById("cart-items");
    let total = 0;
    let subtotal = 0;
    let shipping = 0;
    let tax = 0;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add some trendy items to your cart!</p>
                <button class="btn btn-primary" onclick="goToShop()">Continue Shopping</button>
            </div>
        `;
    } else {
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";
            cartItem.style.animationDelay = `${index * 0.1}s`;

            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-price">₹${item.price}</p>
                </div>
                <div class="product-actions">
                    <div class="qty">
                        <button class="qty-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart('${item.name}')">🗑️</button>
                </div>
            `;

            container.appendChild(cartItem);
        });
    }

    // Calculate totals
    shipping = subtotal > 500 ? 0 : 50;
    tax = Math.round(subtotal * 0.18);
    total = subtotal + shipping + tax;

    // Update summary
    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("shipping").textContent = shipping === 0 ? "Free" : `₹${shipping}`;
    document.getElementById("tax").textContent = `₹${tax}`;
    document.getElementById("total-amount").textContent = `₹${total}`;
}

/* UPDATE QUANTITY */
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
}

/* REMOVE FROM CART */
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
    showToast("Removed from Cart");
}

/* WISHLIST FUNCTIONS */
function toggleWishlist(name, price, image) {
    const existingIndex = wishlist.findIndex(item => item.name === name);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showToast("Removed from Wishlist");
    } else {
        wishlist.push({name, price, image});
        showToast("Added to Wishlist ❤️");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
}

/* RENDER WISHLIST */
function renderWishlist() {
    const container = document.getElementById("wishlist-container");

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-wishlist">
                <div class="empty-wishlist-icon">❤️</div>
                <h3>Your wishlist is empty</h3>
                <p>Save items you love for later!</p>
                <button class="btn btn-primary" onclick="goToShop()">Browse Products</button>
            </div>
        `;
    } else {
        container.innerHTML = "";
        wishlist.forEach((item, index) => {
            const productCard = document.createElement("div");
            productCard.className = "product-card";
            productCard.style.animationDelay = `${index * 0.1}s`;

            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${item.name}</h3>
                    <div class="product-price">
                        <span class="current-price">₹${item.price}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
                        <button class="btn btn-outline" onclick="toggleWishlist('${item.name}', ${item.price}, '${item.image}')">❤️</button>
                    </div>
                </div>
            `;

            container.appendChild(productCard);
        });
    }
}

/* RENDER PRODUCTS */
function renderProducts(filteredProducts = products) {
    const container = document.getElementById("products-container");
    container.innerHTML = "";

    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.setAttribute("data-category", product.category);
        productCard.setAttribute("data-name", product.name);
        productCard.style.animationDelay = `${index * 0.1}s`;

        const stars = "★".repeat(Math.floor(product.rating)) + "☆".repeat(5 - Math.floor(product.rating));

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="quickView('${product.name}', ${product.price}, '${product.image}', '${product.description}')">👁️</button>
                </div>
                ${index < 2 ? '<div class="product-badge">' + (index === 0 ? 'New' : index === 1 ? 'Popular' : 'Bestseller') + '</div>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${product.price}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
                    <button class="btn btn-outline" onclick="toggleWishlist('${product.name}', ${product.price}, '${product.image}')">❤️</button>
                </div>
            </div>
        `;

        container.appendChild(productCard);
    });
}

/* FILTER BY CATEGORY */
function filterByCategory(category) {
    // Update active filter tag
    document.querySelectorAll('.filter-tag').forEach(tag => tag.classList.remove('active'));
    if (category !== 'all') {
        document.querySelector(`[onclick="filterByCategory('${category}')"]`).classList.add('active');
    } else {
        document.querySelector('.filter-tag:first-child').classList.add('active');
    }

    const filteredProducts = category === 'all' ? products : products.filter(product => product.category === category);
    renderProducts(filteredProducts);
}

/* SORT PRODUCTS */
function sortProducts() {
    const sortValue = document.getElementById("sort-select").value;
    let sortedProducts = [...products];

    switch(sortValue) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Keep original order
            break;
    }

    renderProducts(sortedProducts);
}

/* QUICK VIEW MODAL */
function quickView(name, price, image, description) {
    const modal = document.getElementById("quick-view-modal");
    const modalImage = document.getElementById("modal-product-image");
    const modalTitle = document.getElementById("modal-product-title");
    const modalPrice = document.getElementById("modal-product-price");
    const modalDescription = document.getElementById("modal-product-description");
    const modalAddToCart = document.getElementById("modal-add-to-cart");
    const modalAddToWishlist = document.getElementById("modal-add-to-wishlist");

    modalImage.src = image;
    modalTitle.textContent = name;
    modalPrice.textContent = `₹${price}`;
    modalDescription.textContent = description;

    modalAddToCart.onclick = () => {
        addToCart(name, price);
        closeQuickView();
    };

    modalAddToWishlist.onclick = () => {
        toggleWishlist(name, price, image);
    };

    modal.classList.add("show");
}

function closeQuickView() {
    document.getElementById("quick-view-modal").classList.remove("show");
}

/* PROCEED TO CHECKOUT */
function proceedToCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }
    showToast("Order placed successfully! 🎉");

    // Clear cart
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

/* TOAST NOTIFICATION */
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

/* INITIALIZE */
document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();
    updateWishlistCount();
    renderProducts();
});