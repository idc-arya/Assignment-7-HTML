let products = [];
let userCart = [];
let itemLimit = 8;

let storedCart = localStorage.getItem("user_cart");
if (storedCart) {
  userCart = JSON.parse(storedCart);
}

async function fetchProducts() {
  let statusText = document.getElementById("statusMsg");
  statusText.innerText = "Loading products...";

  try {
    let response = await fetch("https://fakestoreapi.com/products");
    let result = await response.json();
    products = result;

    statusText.style.display = "none";
    await fetchCategories();
    displayProducts();
    refreshCart();
  } catch (error) {
    statusText.innerText = "Error loading products from server.";
  }
}

async function fetchCategories() {
  try {
    let res = await fetch("https://fakestoreapi.com/products/categories");
    let categoryList = await res.json();
    let selectBox = document.getElementById("categorySelect");

    for (let i = 0; i < categoryList.length; i++) {
      let opt = document.createElement("option");
      opt.value = categoryList[i];
      opt.innerText = categoryList[i];
      selectBox.appendChild(opt);
    }
  } catch (e) {
    console.log("Could not load categories", e);
  }
}

function displayProducts() {
  let container = document.getElementById("productContainer");
  let searchVal = document.getElementById("searchInput").value.toLowerCase().trim();
  let selectedCategory = document.getElementById("categorySelect").value;
  let selectedSort = document.getElementById("sortSelect").value;
  let statusText = document.getElementById("statusMsg");
  let moreBtn = document.getElementById("loadMoreBtn");

  let filtered = products.filter(function (p) {
    let matchesSearch = p.title.toLowerCase().indexOf(searchVal) !== -1;
    let matchesCat = (selectedCategory === "all" || p.category === selectedCategory);
    return matchesSearch && matchesCat;
  });

  if (selectedSort === "low-high") {
    filtered.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (selectedSort === "high-low") {
    filtered.sort(function (a, b) {
      return b.price - a.price;
    });
  } else if (selectedSort === "a-z") {
    filtered.sort(function (a, b) {
      if (a.title < b.title) return -1;
      if (a.title > b.title) return 1;
      return 0;
    });
  }

  container.innerHTML = "";

  if (filtered.length === 0) {
    statusText.style.display = "block";
    statusText.innerText = "No products found.";
    moreBtn.style.display = "none";
    return;
  }
  statusText.style.display = "none";

  for (let i = 0; i < filtered.length && i < itemLimit; i++) {
    let item = filtered[i];
    let card = document.createElement("div");
    card.className = "item-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <span class="item-cat">${item.category}</span>
      <h4 class="item-title">${item.title}</h4>
      <p class="item-price">$${item.price}</p>
      <button onclick="addProductToCart(${item.id})">Add to Cart</button>
    `;

    container.appendChild(card);
  }

  if (itemLimit < filtered.length) {
    moreBtn.style.display = "inline-block";
  } else {
    moreBtn.style.display = "none";
  }
}

function loadMore() {
  itemLimit = itemLimit + 8;
  displayProducts();
}

function applyFilters() {
  itemLimit = 8;
  displayProducts();
}

function addProductToCart(productId) {
  let selected = null;
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === productId) {
      selected = products[i];
      break;
    }
  }

  let exists = false;
  for (let j = 0; j < userCart.length; j++) {
    if (userCart[j].id === productId) {
      userCart[j].qty += 1;
      exists = true;
      break;
    }
  }

  if (!exists && selected) {
    userCart.push({
      id: selected.id,
      title: selected.title,
      price: selected.price,
      qty: 1
    });
  }

  saveCartData();
  refreshCart();
}

function increaseQty(id) {
  for (let i = 0; i < userCart.length; i++) {
    if (userCart[i].id === id) {
      userCart[i].qty += 1;
      break;
    }
  }
  saveCartData();
  refreshCart();
}

function decreaseQty(id) {
  for (let i = 0; i < userCart.length; i++) {
    if (userCart[i].id === id) {
      userCart[i].qty -= 1;
      if (userCart[i].qty <= 0) {
        userCart.splice(i, 1);
      }
      break;
    }
  }
  saveCartData();
  refreshCart();
}

function deleteCartItem(id) {
  userCart = userCart.filter(function (item) {
    return item.id !== id;
  });
  saveCartData();
  refreshCart();
}

function saveCartData() {
  localStorage.setItem("user_cart", JSON.stringify(userCart));
}

function refreshCart() {
  let count = userCart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);

  let cost = userCart.reduce(function (sum, item) {
    return sum + (item.price * item.qty);
  }, 0);

  document.getElementById("cartCount").innerText = count;
  document.getElementById("cartTotalItems").innerText = count;
  document.getElementById("cartTotalPrice").innerText = cost.toFixed(2);

  let cartDiv = document.getElementById("cartItems");
  cartDiv.innerHTML = "";

  if (userCart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is currently empty.</p>";
    return;
  }

  for (let i = 0; i < userCart.length; i++) {
    let p = userCart[i];
    let row = document.createElement("div");
    row.className = "cart-row";

    row.innerHTML = `
      <span>${p.title.substring(0, 25)}... ($${p.price} x ${p.qty})</span>
      <div>
        <button onclick="decreaseQty(${p.id})">-</button>
        <button onclick="increaseQty(${p.id})">+</button>
        <button onclick="deleteCartItem(${p.id})">Delete</button>
      </div>
    `;
    cartDiv.appendChild(row);
  }
}

function toggleCart() {
  let panel = document.getElementById("cartSection");
  if (panel.style.display === "none") {
    panel.style.display = "block";
  } else {
    panel.style.display = "none";
  }
}

function checkout() {
  if (userCart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let total = document.getElementById("cartTotalPrice").innerText;
  alert("Order placed successfully! Total amount: $" + total);
  userCart = [];
  saveCartData();
  refreshCart();
  toggleCart();
}

fetchProducts();
