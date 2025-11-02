// ===== Sample Product Data =====
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    category: "electronics",
    rating: 4.5,
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR0-6i0iBXAcp7iSoxVWxAAAcR8t5-u1l1YR5HbibNDqZ3eU8z59DonNhpPsz5qmhl-EOGIGCAyKVUKQSa5Jaju-qtSMYmB-83GPmzIzQSu9nCL20xRaUKE"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    category: "electronics",
    rating: 4.2,
    image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    id: 3,
    name: "Casual Sneakers",
    price: 1799,
    category: "fashion",
    rating: 4.3,
    image: "https://m.media-amazon.com/images/I/61L5vYY8J1L._AC_UL480_FMwebp_QL65_.jpg"
  },
  {
    id: 4,
    name: "Men's Jacket",
    price: 2299,
    category: "fashion",
    rating: 4.0,
    image: "https://m.media-amazon.com/images/I/81z3JQZ5VZL._AC_UL480_FMwebp_QL65_.jpg"
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 1599,
    category: "electronics",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/71r2u0A9eZL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    id: 6,
    name: "Stylish Handbag",
    price: 1899,
    category: "fashion",
    rating: 4.4,
    image: "https://m.media-amazon.com/images/I/71aaL5BPL1L._AC_UL480_FMwebp_QL65_.jpg"
  },
  {
    id: 7,
    name: "Laptop",
    price: 59999,
    category: "electronics",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/71vFKBpKakL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    id: 8,
    name: "Wrist Watch",
    price: 3499,
    category: "fashion",
    rating: 4.1,
    image: "https://m.media-amazon.com/images/I/71FQOFKrrwL._AC_UL480_FMwebp_QL65_.jpg"
  }
];

// ===== Selectors =====
const productList = document.getElementById("product-list");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const searchInput = document.getElementById("search");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== Render Products =====
function displayProducts(items) {
  productList.innerHTML = "";
  if (items.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }

  items.forEach((p) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    productCard.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <p>⭐ ${p.rating}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;

    productList.appendChild(productCard);
  });
}

// ===== Filter & Sort Logic =====
function filterAndSort() {
  let filtered = [...products];

  const category = categorySelect?.value || "all";
  const sort = sortSelect?.value || "";
  const search = searchInput?.value?.toLowerCase() || "";

  if (category !== "all") {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (search) {
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(search));
  }

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);

  displayProducts(filtered);
}

searchInput?.addEventListener("input", filterAndSort);
categorySelect?.addEventListener("change", filterAndSort);
sortSelect?.addEventListener("change", filterAndSort);

// ===== Cart Functions =====
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <p>${item.name} x${item.quantity}</p>
      <p>₹${item.price * item.quantity}</p>
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotalElement.textContent = `₹${total.toFixed(2)}`;
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

document.getElementById("clear-cart")?.addEventListener("click", clearCart);
updateCart();
filterAndSort();
