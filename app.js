const screens = Array.from(document.querySelectorAll("[data-screen]"));
const navStack = ["splash"];
const selectedTastes = new Set();
let successTimer = null;
let guests = 2;
let lineOneQuantity = 1;
let cartCount = 2;

const toast = document.querySelector("[data-toast]");
const finalizePalate = document.querySelector('[data-action="finalize-palate"]');

function activeScreenName() {
  const active = document.querySelector(".screen.is-active");
  return active ? active.dataset.screen : "splash";
}

function showScreen(name, push = true) {
  const current = activeScreenName();

  if (successTimer) {
    window.clearTimeout(successTimer);
    successTimer = null;
  }

  screens.forEach((screen) => {
    const isActive = screen.dataset.screen === name;
    screen.classList.toggle("is-active", isActive);
    if (isActive) {
      screen.scrollTop = 0;
    }
  });

  if (push && current !== name) {
    navStack.push(name);
  }

  if (name === "success") {
    successTimer = window.setTimeout(() => showScreen("map"), 1700);
  }
}

function goBack() {
  if (navStack.length <= 1) {
    showScreen("authChoice", false);
    return;
  }

  navStack.pop();
  showScreen(navStack[navStack.length - 1], false);
}

function flash(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(flash.timer);
  flash.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 1700);
}

function validateForm(form) {
  const inputs = Array.from(form.querySelectorAll("input"));
  let valid = true;

  inputs.forEach((input) => {
    const wrapper = input.closest(".line-field");
    const missing = !input.value.trim();
    wrapper?.classList.toggle("has-error", missing);
    if (missing) {
      valid = false;
    }
  });

  return valid;
}

function updateTasteCta() {
  if (finalizePalate) {
    finalizePalate.disabled = selectedTastes.size < 3;
    finalizePalate.textContent =
      selectedTastes.size < 3
        ? `SELECT ${3 - selectedTastes.size} MORE`
        : "FINALIZE MY CELLAR";
  }
}

function formatTwoDigit(value) {
  return String(value).padStart(2, "0");
}

function updateGuests() {
  const total = guests * 85;
  document.querySelectorAll("[data-guest-count]").forEach((node) => {
    node.textContent = formatTwoDigit(guests);
  });
  document.querySelectorAll("[data-guest-label]").forEach((node) => {
    node.textContent = `${guests} GUESTS`;
  });
  document.querySelectorAll("[data-guest-confirm], [data-guest-reservation], [data-guest-pass]").forEach((node) => {
    node.textContent = formatTwoDigit(guests);
  });
  document.querySelectorAll("[data-total-due], [data-total-confirm]").forEach((node) => {
    node.textContent = `$${total}.00`;
  });
}

function updateCart() {
  const total = 120 + lineOneQuantity * 85;
  document.querySelector("[data-line-one]").textContent = formatTwoDigit(lineOneQuantity);
  document.querySelector("[data-cart-total]").textContent = `$${total}.00`;
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = String(cartCount);
  });
}

document.addEventListener("click", (event) => {
  const navButton = event.target.closest("[data-nav]");
  if (navButton) {
    showScreen(navButton.dataset.nav);
    return;
  }

  if (event.target.closest("[data-back]")) {
    goBack();
    return;
  }

  const tasteButton = event.target.closest("[data-taste]");
  if (tasteButton) {
    const taste = tasteButton.dataset.taste;
    if (selectedTastes.has(taste)) {
      selectedTastes.delete(taste);
      tasteButton.classList.remove("is-selected");
    } else {
      selectedTastes.add(taste);
      tasteButton.classList.add("is-selected");
    }
    updateTasteCta();
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;

  if (action === "finalize-palate" && selectedTastes.size >= 3) {
    showScreen("success");
    return;
  }

  if (action === "guest-minus") {
    guests = Math.max(1, guests - 1);
    updateGuests();
    return;
  }

  if (action === "guest-plus") {
    guests = Math.min(8, guests + 1);
    updateGuests();
    return;
  }

  if (action === "cart-minus") {
    lineOneQuantity = Math.max(1, lineOneQuantity - 1);
    updateCart();
    return;
  }

  if (action === "cart-plus") {
    lineOneQuantity += 1;
    updateCart();
    return;
  }

  if (action === "add-cart") {
    cartCount += 1;
    updateCart();
    flash("Added to cellar");
    return;
  }

  if (action === "favorite") {
    event.target.closest("button")?.classList.toggle("is-selected");
    flash("Preference saved");
    return;
  }

  if (action === "export-archive") {
    flash("Archive export prepared");
  }
});

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm(form)) {
      flash("Complete required fields");
      return;
    }

    showScreen(form.dataset.form === "signin" ? "map" : "verify");
  });
});

document.querySelectorAll(".line-field input").forEach((input) => {
  input.addEventListener("input", () => {
    input.closest(".line-field")?.classList.remove("has-error");
  });
});

document.querySelectorAll(".code-grid input").forEach((input, index, all) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 1);
    if (input.value && all[index + 1]) {
      all[index + 1].focus();
    }
  });
});

document.querySelectorAll(".date-row button, .time-grid button, .payment-list button, .rating-row button").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.parentElement;
    group.querySelectorAll("button").forEach((candidate) => candidate.classList.remove("is-selected"));
    button.classList.add("is-selected");

    if (button.dataset.rating) {
      document.querySelector("[data-rating-output]").textContent = button.dataset.rating;
    }
  });
});

updateTasteCta();
updateGuests();
updateCart();
