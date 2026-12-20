
// ============================================
// NOVA - PREMIUM MINI E-COMMERCE STORE
// HTML + CSS + JavaScript
// ============================================


// ============================================
// 1. PRODUCT DATA
// All product prices are stored as numbers.
// ============================================

const products = [
    {
        id: 1,
        name: "Studio Wireless Headphones",
        category: "Electronics",
        price: 2499,
        oldPrice: 3299,
        rating: 4.8,
        reviews: 124,
        badge: "BESTSELLER",
        description: "Immersive sound with a comfortable fit.",
        image: "https://images.squarespace-cdn.com/content/v1/61523d0543d614310b907e60/79f6b784-9799-4a46-b5cd-55449db449c5/Kayla%2BCraig.jpg"
    },
    {
        id: 2,
        name: "AirBeat Wireless Earbuds",
        category: "Electronics",
        price: 1499,
        oldPrice: 1999,
        rating: 4.7,
        reviews: 98,
        badge: "POPULAR",
        description: "Compact design with clear everyday sound.",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 3,
        name: "Minimal Classic Watch",
        category: "Accessories",
        price: 1899,
        oldPrice: 2499,
        rating: 4.9,
        reviews: 86,
        badge: "NEW",
        description: "A timeless finish for every occasion.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 4,
        name: "Everyday Street Sneakers",
        category: "Fashion",
        price: 2199,
        oldPrice: 2799,
        rating: 4.8,
        reviews: 156,
        badge: "BESTSELLER",
        description: "Comfortable steps with a bold style.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 5,
        name: "Urban Explorer Backpack",
        category: "Accessories",
        price: 1299,
        oldPrice: 1699,
        rating: 4.6,
        reviews: 73,
        badge: "POPULAR",
        description: "A practical companion for busy days.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 6,
        name: "Everyday Style Sunglasses",
        category: "Fashion",
        price: 899,
        oldPrice: 1199,
        rating: 4.7,
        reviews: 64,
        badge: "NEW",
        description: "An effortless finishing touch.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 7,
        name: "Glow Essentials Skincare Set",
        category: "Beauty",
        price: 1099,
        oldPrice: 1499,
        rating: 4.8,
        reviews: 112,
        badge: "POPULAR",
        description: "Simple daily essentials for your routine.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 8,
        name: "Aura Ambient Table Lamp",
        category: "Home",
        price: 1799,
        oldPrice: 2299,
        rating: 4.9,
        reviews: 91,
        badge: "NEW",
        description: "Bring a warm glow to your space.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 9,
        name: "Bloom Signature Perfume",
        category: "Beauty",
        price: 1599,
        oldPrice: 1999,
        rating: 4.8,
        reviews: 88,
        badge: "BESTSELLER",
        description: "A delicate fragrance for everyday moments.",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=85"
    },
    {
        id: 10,
        name: "Hydra Everyday Bottle",
        category: "Home",
        price: 699,
        oldPrice: 899,
        rating: 4.6,
        reviews: 57,
        badge: "NEW",
        description: "A reusable bottle for life on the go.",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=85"
    }
];


// ============================================
// 2. SELECT HTML ELEMENTS
// ============================================

const productsGrid = document.getElementById("products-grid");
const noProducts = document.getElementById("no-products");
const resultsCount = document.getElementById("results-count");

const categoryList = document.getElementById("category-list");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");

const cartTrigger = document.getElementById("cart-trigger");
const cartCount = document.getElementById("cart-count");
const cartHeadingCount = document.getElementById("cart-heading-count");

const cartEmpty = document.getElementById("cart-empty");
const cartItems = document.getElementById("cart-items");
const cartSummary = document.getElementById("cart-summary");

const cartSubtotal = document.getElementById("cart-subtotal");
const cartDelivery = document.getElementById("cart-delivery");
const cartTotal = document.getElementById("cart-total");

const deliveryNote = document.getElementById("delivery-note");

const checkoutButton = document.getElementById("checkout-button");
const checkoutDialog = document.getElementById("checkout-dialog");
const checkoutItems = document.getElementById("checkout-items");

const checkoutSubtotal = document.getElementById("checkout-subtotal");
const checkoutDelivery = document.getElementById("checkout-delivery");
const checkoutTotal = document.getElementById("checkout-total");

const closeCheckout = document.getElementById("close-checkout");
const continueShopping = document.getElementById("continue-shopping");

const toastMessage = document.getElementById("toast-message");


// ============================================
// 3. APPLICATION STATE
// ============================================

let selectedCategory = "All";
let searchTerm = "";
let toastTimer;

const STORAGE_KEY = "novaShoppingCart";


// ============================================
// 4. CURRENCY FORMATTER
// ============================================

function formatMoney(amount) {
    return Number(amount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });
}


// ============================================
// 5. LOCALSTORAGE FUNCTIONS
// ============================================

function loadCart() {
    try {
        const savedCart = localStorage.getItem(STORAGE_KEY);

        if (!savedCart) {
            return {};
        }

        const parsedCart = JSON.parse(savedCart);

        if (
            !parsedCart ||
            typeof parsedCart !== "object" ||
            Array.isArray(parsedCart)
        ) {
            return {};
        }

        const validCart = {};

        Object.entries(parsedCart).forEach(([id, quantity]) => {
            const productExists = products.some(
                product => product.id === Number(id)
            );

            const validQuantity =
                Number.isSafeInteger(quantity) &&
                quantity > 0 &&
                quantity <= 99;

            if (productExists && validQuantity) {
                validCart[id] = quantity;
            }
        });

        return validCart;

    } catch (error) {
        console.warn("Could not load saved cart:", error);
        return {};
    }
}

let cart = loadCart();


function saveCart() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error("Could not save shopping cart:", error);
        showToast("Unable to save cart in this browser.");
    }
}


// ============================================
// 6. TOAST NOTIFICATIONS
// ============================================

function showToast(message) {
    toastMessage.textContent = message;
    toastMessage.classList.add("show");

    window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(() => {
        toastMessage.classList.remove("show");
    }, 2500);
}


// ============================================
// 7. PRODUCT CARD CREATION
// Products are rendered from JavaScript data.
// ============================================

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    image.onerror = () => {
        image.style.display = "none";
        imageWrap.style.background = "#eee9ff";

        const fallback = document.createElement("span");
        fallback.textContent = product.name;
        fallback.style.cssText =
            "padding:15px;text-align:center;color:#5436c4;font-size:12px;font-weight:700;";

        imageWrap.appendChild(fallback);
    };

    const badge = document.createElement("span");
    badge.className = "product-badge";

    if (product.badge === "NEW") {
        badge.classList.add("new");
    } else if (product.badge === "POPULAR") {
        badge.classList.add("sale");
    }

    badge.textContent = product.badge;

    imageWrap.append(image, badge);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const priceRow = document.createElement("div");
    priceRow.className = "product-price-row";

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = formatMoney(product.price);

    const oldPrice = document.createElement("span");
    oldPrice.className = "product-old-price";
    oldPrice.textContent = formatMoney(product.oldPrice);

    priceRow.append(price, oldPrice);

    const rating = document.createElement("div");
    rating.className = "product-rating";

    const ratingStars = document.createElement("span");
    ratingStars.textContent = "★".repeat(5);

    const ratingText = document.createElement("span");
    ratingText.textContent = `${product.rating} (${product.reviews} reviews)`;

    rating.append(ratingStars, ratingText);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "add-to-cart";
    button.dataset.productId = String(product.id);
    button.textContent = "Add to Cart  +";

    info.append(category, name, description, priceRow, rating, button);

    card.append(imageWrap, info);

    return card;
}


// ============================================
// 8. FILTER AND SORT PRODUCTS
// ============================================

function getVisibleProducts() {
    let visibleProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const query = searchTerm.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    const sortOption = sortSelect.value;

    if (sortOption === "price-low") {
        visibleProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
        visibleProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === "name") {
        visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    return visibleProducts;
}


// ============================================
// 9. RENDER PRODUCT CATALOGUE
// ============================================

function renderProducts() {
    const visibleProducts = getVisibleProducts();

    productsGrid.replaceChildren();

    visibleProducts.forEach(product => {
        productsGrid.appendChild(createProductCard(product));
    });

    noProducts.hidden = visibleProducts.length > 0;
    productsGrid.hidden = visibleProducts.length === 0;

    resultsCount.textContent =
        `Showing ${visibleProducts.length} of ${products.length} products`;
}


// ============================================
// 10. CATEGORY FILTERS
// ============================================

categoryList.addEventListener("click", event => {
    const button = event.target.closest(".category-chip");

    if (!button) {
        return;
    }

    selectedCategory = button.dataset.category;

    document.querySelectorAll(".category-chip").forEach(chip => {
        chip.classList.toggle("active", chip === button);
    });

    renderProducts();
});


// ============================================
// 11. SEARCH PRODUCTS
// ============================================

searchForm.addEventListener("submit", event => {
    event.preventDefault();

    searchTerm = searchInput.value.trim();

    renderProducts();

    if (searchTerm && getVisibleProducts().length === 0) {
        showToast("No matching products found.");
    } else if (searchTerm) {
        showToast("Showing matching products.");
    }
});

searchInput.addEventListener("search", () => {
    searchTerm = searchInput.value.trim();
    renderProducts();
});


// ============================================
// 12. SORT PRODUCTS
// ============================================

sortSelect.addEventListener("change", renderProducts);


// ============================================
// 13. RESET PRODUCT FILTERS
// ============================================

document.getElementById("reset-filters").addEventListener("click", () => {
    selectedCategory = "All";
    searchTerm = "";

    searchInput.value = "";
    sortSelect.value = "featured";

    document.querySelectorAll(".category-chip").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "All"
        );
    });

    renderProducts();
    showToast("Filters cleared.");
});


// ============================================
// 14. ADD PRODUCT TO CART
// ============================================

function addToCart(id) {
    const product = products.find(item => item.id === Number(id));

    if (!product) {
        showToast("This product could not be found.");
        return;
    }

    const currentQuantity = cart[id] || 0;

    if (currentQuantity >= 99) {
        showToast("Maximum quantity reached.");
        return;
    }

    cart[id] = currentQuantity + 1;

    saveCart();
    renderCart();

    showToast(`${product.name} added to your cart!`);
}


// ============================================
// 15. CHANGE PRODUCT QUANTITY
// ============================================

function changeQuantity(id, delta) {
    const quantity = cart[id] || 0;

    if (quantity === 0) {
        return;
    }

    const updatedQuantity = quantity + delta;

    if (updatedQuantity <= 0) {
        delete cart[id];
    } else if (updatedQuantity <= 99) {
        cart[id] = updatedQuantity;
    } else {
        showToast("Maximum quantity reached.");
        return;
    }

    saveCart();
    renderCart();
}


// ============================================
// 16. REMOVE PRODUCT COMPLETELY
// ============================================

function removeItem(id) {
    if (!Object.prototype.hasOwnProperty.call(cart, id)) {
        return;
    }

    const product = products.find(item => item.id === Number(id));

    delete cart[id];

    saveCart();
    renderCart();

    showToast(`${product ? product.name : "Item"} removed from cart.`);
}


// ============================================
// 17. CALCULATE CART TOTALS USING REDUCE
// ============================================

function calculateTotals() {
    const subtotal = Object.keys(cart).reduce((sum, id) => {
        const product = products.find(
            item => item.id === Number(id)
        );

        if (!product) {
            return sum;
        }

        return sum + product.price * cart[id];

    }, 0);

    // Delivery rule:
    // Orders below ₹1,999 have a ₹49 delivery fee.
    // Orders of ₹1,999 or more get free delivery.

    const delivery = subtotal > 0 && subtotal < 1999 ? 49 : 0;

    const total = subtotal + delivery;

    const itemCount = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity,
        0
    );

    return {
        subtotal,
        delivery,
        total,
        itemCount
    };
}


// ============================================
// 18. CREATE CART ITEM
// ============================================

function createCartItem(product, quantity) {
    const row = document.createElement("div");
    row.className = "cart-item";

    const image = document.createElement("img");
    image.className = "cart-item-image";
    image.src = product.image;
    image.alt = product.name;

    image.onerror = () => {
        image.style.visibility = "hidden";
    };

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("h3");
    name.className = "cart-item-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "cart-item-price";
    price.textContent = formatMoney(product.price * quantity);

    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";

    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.dataset.action = "decrease";
    decrease.dataset.productId = String(product.id);
    decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    decrease.textContent = "−";

    const quantityValue = document.createElement("span");
    quantityValue.textContent = quantity;

    const increase = document.createElement("button");
    increase.type = "button";
    increase.dataset.action = "increase";
    increase.dataset.productId = String(product.id);
    increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
    increase.textContent = "+";

    quantityControl.append(decrease, quantityValue, increase);

    info.append(name, price, quantityControl);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.dataset.productId = String(product.id);
    remove.setAttribute("aria-label", `Remove ${product.name}`);
    remove.textContent = "×";

    row.append(image, info, remove);

    return row;
}


// ============================================
// 19. RENDER THE COMPLETE SHOPPING CART
// ============================================

function renderCart() {
    cartItems.replaceChildren();

    const validItems = Object.entries(cart).filter(([id, quantity]) => {
        return (
            products.some(product => product.id === Number(id)) &&
            Number.isSafeInteger(quantity) &&
            quantity > 0
        );
    });

    validItems.forEach(([id, quantity]) => {
        const product = products.find(
            item => item.id === Number(id)
        );

        cartItems.appendChild(createCartItem(product, quantity));
    });

    const totals = calculateTotals();

    cartCount.textContent = totals.itemCount;
    cartHeadingCount.textContent =
        `${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"}`;

    const isEmpty = totals.itemCount === 0;

    cartEmpty.hidden = !isEmpty;
    cartSummary.hidden = isEmpty;

    if (isEmpty) {
        cartItems.replaceChildren();
    }

    cartSubtotal.textContent = formatMoney(totals.subtotal);
    cartDelivery.textContent =
        totals.delivery === 0 && totals.subtotal > 0
            ? "FREE"
            : formatMoney(totals.delivery);

    cartTotal.textContent = formatMoney(totals.total);

    if (totals.subtotal === 0) {
        deliveryNote.textContent = "✧ Free delivery on orders above ₹1,999.";
    } else if (totals.delivery === 0) {
        deliveryNote.textContent = "✓ You unlocked free delivery!";
    } else {
        const remaining = 1999 - totals.subtotal;

        deliveryNote.textContent =
            `✧ Add ${formatMoney(remaining)} more for free delivery.`;
    }
}


// ============================================
// 20. CART BUTTON EVENTS
// Event delegation handles cart controls.
// ============================================

cartItems.addEventListener("click", event => {
    const decreaseButton = event.target.closest('[data-action="decrease"]');
    const increaseButton = event.target.closest('[data-action="increase"]');
    const removeButton = event.target.closest(".remove-item");

    if (decreaseButton) {
        changeQuantity(
            decreaseButton.dataset.productId,
            -1
        );
    } else if (increaseButton) {
        changeQuantity(
            increaseButton.dataset.productId,
            1
        );
    } else if (removeButton) {
        removeItem(removeButton.dataset.productId);
    }
});


// ============================================
// 21. PRODUCT ADD-TO-CART EVENT
// ============================================

productsGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");

    if (!button || button.disabled) {
        return;
    }

    addToCart(button.dataset.productId);
});


// ============================================
// 22. OPEN SHOPPING CART
// ============================================

cartTrigger.addEventListener("click", () => {
    document.getElementById("shopping-cart").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// ============================================
// 23. PREPARE CHECKOUT PREVIEW
// ============================================

function renderCheckoutPreview() {
    checkoutItems.replaceChildren();

    Object.entries(cart).forEach(([id, quantity]) => {
        const product = products.find(
            item => item.id === Number(id)
        );

        if (!product) {
            return;
        }

        const row = document.createElement("div");
        row.className = "checkout-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");
        info.className = "checkout-item-info";

        const name = document.createElement("strong");
        name.textContent = product.name;

        const detail = document.createElement("small");
        detail.textContent = `Quantity: ${quantity}`;

        info.append(name, detail);

        const lineTotal = document.createElement("strong");
        lineTotal.textContent = formatMoney(
            product.price * quantity
        );

        row.append(image, info, lineTotal);

        checkoutItems.appendChild(row);
    });

    const totals = calculateTotals();

    checkoutSubtotal.textContent = formatMoney(totals.subtotal);

    checkoutDelivery.textContent =
        totals.delivery === 0 && totals.subtotal > 0
            ? "FREE"
            : formatMoney(totals.delivery);

    checkoutTotal.textContent = formatMoney(totals.total);
}


// ============================================
// 24. OPEN CHECKOUT DIALOG
// ============================================

checkoutButton.addEventListener("click", () => {
    if (calculateTotals().itemCount === 0) {
        showToast("Add a product before checking out.");
        return;
    }

    renderCheckoutPreview();

    if (typeof checkoutDialog.showModal === "function") {
        checkoutDialog.showModal();
    } else {
        showToast("Your browser does not support the checkout preview.");
    }
});


// ============================================
// 25. CLOSE CHECKOUT DIALOG
// ============================================

closeCheckout.addEventListener("click", () => {
    checkoutDialog.close();
});

continueShopping.addEventListener("click", () => {
    checkoutDialog.close();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
});

checkoutDialog.addEventListener("click", event => {
    if (event.target === checkoutDialog) {
        checkoutDialog.close();
    }
});


// ============================================
// 26. NEWSLETTER DEMO
// ============================================

const newsletterForm = document.getElementById("newsletter-form");

newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("newsletter-email").value.trim();

    if (!email) {
        showToast("Please enter your email address.");
        return;
    }

    showToast("Thank you! Newsletter demo submitted.");
    newsletterForm.reset();
});


// ============================================
// 27. WISHLIST BUTTON DEMO
// ============================================

const wishlistButton = document.querySelector(".wishlist-button");

wishlistButton.addEventListener("click", () => {
    const isActive = wishlistButton.classList.toggle("active");

    wishlistButton.setAttribute("aria-pressed", String(isActive));

    wishlistButton.textContent = isActive ? "♥" : "♡";

    showToast(
        isActive
            ? "Wishlist preview activated."
            : "Wishlist preview cleared."
    );
});


// ============================================
// 28. INITIALIZE STORE
// ============================================

function initializeStore() {
    renderProducts();
    renderCart();

    console.log("NOVA store initialized successfully.");
    console.log("Available products:", products.length);
    console.log("Saved cart:", cart);
}

initializeStore();
