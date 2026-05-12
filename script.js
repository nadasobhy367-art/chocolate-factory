const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const cartButton = document.querySelector(".cart-button");
const closeCart = document.querySelector(".close-cart");
const scrim = document.querySelector(".scrim");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");
const checkout = document.querySelector(".checkout");
const form = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");

const cart = [];

function formatCurrency(value) {
  return `${value.toLocaleString("ar-EG")} ج.م`;
}

function openCart() {
  body.classList.add("cart-open");
  document.querySelector(".cart-panel").setAttribute("aria-hidden", "false");
}

function closeCartPanel() {
  body.classList.remove("cart-open");
  document.querySelector(".cart-panel").setAttribute("aria-hidden", "true");
}

function renderCart() {
  cartItems.innerHTML = "";
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <span>${item.qty} × ${formatCurrency(item.price)}</span>
      </div>
      <button class="remove-item" type="button" aria-label="حذف ${item.name}" data-name="${item.name}">×</button>
    `;
    cartItems.appendChild(row);
  });

  cartEmpty.classList.toggle("visible", cart.length === 0);
  cartCount.textContent = count;
  cartTotal.textContent = formatCurrency(total);
  checkout.disabled = cart.length === 0;
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".add-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find((item) => item.name === name);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    button.textContent = "تمت الإضافة";
    setTimeout(() => {
      button.textContent = "إضافة";
    }, 900);

    renderCart();
    openCart();
  });
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;

  const index = cart.findIndex((item) => item.name === removeButton.dataset.name);
  if (index >= 0) {
    cart.splice(index, 1);
    renderCart();
  }
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
scrim.addEventListener("click", closeCartPanel);

checkout.addEventListener("click", () => {
  if (cart.length === 0) return;
  const summary = cart.map((item) => `${item.name} (${item.qty})`).join("، ");
  closeCartPanel();
  formNote.textContent = `تم تجهيز ملخص الطلب: ${summary}. املئي بيانات التواصل لإكمال الطلب.`;
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth", block: "start" });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name");
  formNote.textContent = `شكرًا يا ${name}، تم تسجيل الطلب على الواجهة. يمكن ربطه لاحقًا بخدمة إرسال أو قاعدة بيانات.`;
  form.reset();
});

renderCart();
