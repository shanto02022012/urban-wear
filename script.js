
// Mobile Navigation
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("show");
  menuToggle.textContent = nav.classList.contains("show") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    menuToggle.textContent = "☰";
  });
});

// Product Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    products.forEach(product => {
      const match =
        category === "all" ||
        product.dataset.category === category;

      product.classList.toggle("hidden", !match);
    });
  });
});

// Shopping Cart
let cart = [];

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function updateCart() {
  cartCount.textContent = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your bag is currently empty.</p>';
  }

  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const price = document.createElement("small");
    price.textContent = `৳ ${item.price.toLocaleString("en-BD")} each`;

    info.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.addEventListener("click", () => changeQuantity(index, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.addEventListener("click", () => changeQuantity(index, 1));

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeItem(index));

    controls.append(minus, quantity, plus, remove);
    row.append(info, controls);
    cartItems.appendChild(row);
  });

  cartTotal.textContent = `৳ ${total.toLocaleString("en-BD")}`;
}

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name,
      price,
      quantity: 1
    });
  }

  updateCart();
}

function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// Add to Bag Buttons
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    addToCart(name, price);

    const originalText = button.textContent;
    button.textContent = "Added ✓";

    setTimeout(() => {
      button.textContent = originalText;
    }, 1000);
  });
});

// WhatsApp Order
document.getElementById("order-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  // Replace with the shop's authorized WhatsApp number.
  // Use country code and digits only, without + or spaces.
  const whatsappNumber = "8801XXXXXXXXX";

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  let message = "Hello! I would like to place an order:\n\n";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ৳${item.price * item.quantity}\n`;
  });

  message += `\nTotal: ৳${total}\n`;
  message += "\nPlease confirm availability and delivery details.";

  const url =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  if (whatsappNumber.includes("X")) {
    alert("Demo mode: Add an authorized WhatsApp number to enable ordering.");
    return;
  }

  window.open(url, "_blank", "noopener,noreferrer");
});

updateCart();
