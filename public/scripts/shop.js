(() => {
  const products = {
    facewash: {
      name: "Gentle Facial Cleanser",
      price: 499,
      ingredients: "Water, glycerin, cocamidopropyl betaine, aloe vera extract, and panthenol.",
      reviews: ["Gentle and easy to rinse off.", "Leaves my skin feeling fresh.", "A nice simple step in my routine."]
    },
    moisturizer: {
      name: "Hydrating Glow Cream",
      price: 699,
      ingredients: "Water, glycerin, shea butter, squalane, niacinamide, and vitamin E.",
      reviews: ["Comfortable under makeup.", "A lovely everyday moisturizer.", "Feels soft without being heavy."]
    },
    serum: {
      name: "Glow Boost Serum",
      price: 799,
      ingredients: "Water, glycerin, niacinamide, hyaluronic acid, and panthenol.",
      reviews: ["Sinks in quickly.", "Easy to layer with moisturizer.", "My skin feels hydrated."]
    },
    lipstick: {
      name: "Velvet Matte Lipstick",
      price: 599,
      ingredients: "Castor seed oil, beeswax, shea butter, vitamin E, and cosmetic pigments.",
      reviews: ["The color is lovely.", "Comfortable for a matte finish.", "A handy shade for everyday."]
    },
    sunscreen: {
      name: "Daily Mineral Sunscreen",
      price: 799,
      ingredients: "Zinc oxide, caprylic/capric triglyceride, glycerin, and vitamin E.",
      reviews: ["Spreads smoothly.", "A useful last step in my morning routine.", "Feels comfortable on my skin."]
    },
    toner: {
      name: "Rose Water Toner",
      price: 699,
      ingredients: "Water, rose flower water, glycerin, and panthenol.",
      reviews: ["Refreshing after cleansing.", "A light and pleasant toner.", "Simple to add to my routine."]
    },
    mascara: {
      name: "Volume Lash Mascara",
      price: 599,
      ingredients: "Water, beeswax, carnauba wax, iron oxides, and cellulose fibers.",
      reviews: ["Easy to apply.", "A good everyday mascara.", "Builds up nicely in light coats."]
    },
    facecream: {
      name: "Barrier Repair Cream",
      price: 749,
      ingredients: "Water, glycerin, ceramides, squalane, panthenol, and shea butter.",
      reviews: ["Feels comforting on dry areas.", "A rich night cream for me.", "Leaves skin feeling soft."]
    }
  };
  const cartKey = "glowly-cart";
  const cards = Array.from(document.querySelectorAll(".card")).filter(card =>
    card.querySelector(".add input")
  );
  if (!cards.length) {
    const receipt = document.getElementById("demo-order-summary");
    const order = JSON.parse(sessionStorage.getItem("glowly-demo-order") || "null");
    if (receipt && order) {
      receipt.hidden = false;
      receipt.textContent = `Demo order complete · ${order.count} item(s) · ₹${Number(order.total).toLocaleString("en-IN")} · Payment choice: ${order.payment}${order.packaging ? ` · ${order.packaging}` : ""}${order.pincode ? ` · Delivery PIN ${order.pincode}` : ""}. No payment was collected.`;
      sessionStorage.removeItem("glowly-demo-order");
    }
    return;
  }

  const cart = JSON.parse(localStorage.getItem(cartKey) || "{}");
  const money = amount => `₹${amount.toLocaleString("en-IN")}`;
  const saveCart = () => localStorage.setItem(cartKey, JSON.stringify(cart));
  const itemCount = () => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const total = () => Object.entries(cart).reduce((sum, [id, quantity]) =>
    sum + (products[id] ? products[id].price * quantity : 0), 0);

  document.querySelector(".banner-in img")?.setAttribute("src", "assets/facecream.jpg");
  const bannerImage = document.querySelector(".banner-in img");
  if (bannerImage) bannerImage.alt = "Real skincare products arranged together";

  const detailDialog = document.createElement("dialog");
  detailDialog.className = "shop-dialog product-dialog";
  detailDialog.setAttribute("aria-labelledby", "product-dialog-title");
  detailDialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close product details">&times;</button>
    <div class="product-detail">
      <img class="detail-image" alt="">
      <div class="detail-copy">
        <p class="sample-note">Demo product information — check the product packaging for verified details.</p>
        <h2 id="product-dialog-title"></h2>
        <p class="detail-price"></p>
        <h3>Ingredients</h3><p class="detail-ingredients"></p>
        <h3>Dates</h3><p class="detail-dates">Sample batch only: Manufactured 01 Nov 2026 · Expires 31 Oct 2028. These are illustrative demo dates, not verified product batch dates.</p>
        <h3>Customer reviews</h3>
        <p class="sample-note">Example reviews for this demo store; not verified customer submissions.</p>
        <ul class="detail-reviews"></ul>
        <div class="detail-actions">
          <button type="button" class="btn detail-add">Add to cart</button>
          <button type="button" class="btn detail-buy">Buy now</button>
        </div>
      </div>
    </div>`;
  document.body.append(detailDialog);

  const checkoutDialog = document.createElement("dialog");
  checkoutDialog.className = "shop-dialog checkout-dialog";
  checkoutDialog.setAttribute("aria-labelledby", "checkout-title");
  checkoutDialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close checkout">&times;</button>
    <h2 id="checkout-title">Checkout</h2>
    <p class="sample-note">Demo checkout only. No payment is collected and no order is sent to a store.</p>
    <form class="checkout-form">
      <label>Your name<input name="name" autocomplete="name" required></label>
      <label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label>
      <label>Delivery address<textarea name="address" autocomplete="street-address" rows="2" required></textarea></label>
      <fieldset><legend>Payment method</legend>
        <label><input type="radio" name="payment" value="Cash on delivery" required> Cash on delivery</label>
        <label><input type="radio" name="payment" value="Card"> Credit or debit card <small>(demo selection)</small></label>
        <label><input type="radio" name="payment" value="UPI"> UPI <small>(demo selection)</small></label>
      </fieldset>
      <p class="checkout-total"></p>
      <button class="btn" type="submit">Place demo order</button>
    </form>`;
  document.body.append(checkoutDialog);

  const cartToggle = document.getElementById("cart");
  const cartDrawer = document.querySelector(".drawer");
  const cartList = cartDrawer?.querySelector("ul");
  const emptyMessage = cartDrawer?.querySelector(".empty");
  const totalLabel = cartDrawer?.querySelector(".total");
  const badge = document.querySelector(".badge");
  if (!cartToggle || !cartDrawer || !cartList || !emptyMessage || !totalLabel || !badge) return;

  const checkoutButton = document.createElement("button");
  checkoutButton.className = "btn checkout-open";
  checkoutButton.type = "button";
  checkoutButton.textContent = "Continue to checkout";
  cartDrawer.append(checkoutButton);

  function renderCart() {
    cartList.replaceChildren();
    Object.entries(cart).forEach(([id, quantity]) => {
      const product = products[id];
      if (!product || quantity < 1) return;
      const input = document.getElementById(`add-${id}`);
      const image = input?.closest(".card")?.querySelector(".pic img")?.getAttribute("src") || "";
      const line = document.createElement("li");
      line.className = "line cart-line";
      line.innerHTML = `
        <img src="${image}" alt="">
        <span>${product.name}<br><small>${money(product.price)} each</small></span>
        <span class="quantity-controls">
          <button type="button" data-cart-action="decrease" data-product="${id}" aria-label="Decrease ${product.name} quantity">−</button>
          <span>${quantity}</span>
          <button type="button" data-cart-action="increase" data-product="${id}" aria-label="Increase ${product.name} quantity">+</button>
        </span>
        <button type="button" class="remove-item" data-cart-action="remove" data-product="${id}" aria-label="Remove ${product.name}">Remove</button>`;
      cartList.append(line);
    });
    const count = itemCount();
    badge.textContent = String(count);
    emptyMessage.hidden = count > 0;
    totalLabel.textContent = `Total: ${money(total())}`;
    checkoutButton.hidden = count === 0;
    cards.forEach(card => {
      const input = card.querySelector(".add input");
      const id = input.id.replace(/^add-/, "");
      input.checked = Boolean(cart[id]);
    });
    saveCart();
  }

  function addProduct(id, amount) {
    if (!products[id]) return;
    cart[id] = Math.max(0, (cart[id] || 0) + amount);
    if (!cart[id]) delete cart[id];
    renderCart();
  }

  function openCheckout() {
    if (!itemCount()) return;
    checkoutDialog.querySelector(".checkout-total").textContent = `Order total: ${money(total())}`;
    checkoutDialog.showModal();
  }

  function openProduct(card) {
    const input = card.querySelector(".add input");
    const id = input.id.replace(/^add-/, "");
    const product = products[id];
    if (!product) return;
    detailDialog.dataset.product = id;
    detailDialog.querySelector(".detail-image").src = card.querySelector(".pic img").src;
    detailDialog.querySelector(".detail-image").alt = product.name;
    detailDialog.querySelector("#product-dialog-title").textContent = product.name;
    detailDialog.querySelector(".detail-price").textContent = money(product.price);
    detailDialog.querySelector(".detail-ingredients").textContent = product.ingredients;
    const reviewList = detailDialog.querySelector(".detail-reviews");
    reviewList.replaceChildren(...product.reviews.map(review => {
      const item = document.createElement("li");
      item.textContent = `★★★★★  “${review}”`;
      return item;
    }));
    detailDialog.showModal();
  }

  cards.forEach(card => {
    const input = card.querySelector(".add input");
    const id = input.id.replace(/^add-/, "");
    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "product-details-link";
    detailsButton.textContent = "View details & reviews";
    detailsButton.setAttribute("aria-haspopup", "dialog");
    card.querySelector(".info").append(detailsButton);
    detailsButton.addEventListener("click", () => openProduct(card));
    card.querySelector(".pic img").addEventListener("click", () => openProduct(card));
    card.querySelector(".pic img").classList.add("product-image-open");
    const title = card.querySelector(".info h3");
    title.tabIndex = 0;
    title.setAttribute("role", "button");
    title.setAttribute("aria-haspopup", "dialog");
    title.addEventListener("click", () => openProduct(card));
    title.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProduct(card);
      }
    });
    input.addEventListener("change", () => {
      if (input.checked) cart[id] = 1;
      else delete cart[id];
      renderCart();
    });
  });

  document.querySelector(".drawer-top label")?.addEventListener("click", () => {
    cartToggle.checked = false;
  });
  cartList.addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const id = button.dataset.product;
    if (button.dataset.cartAction === "increase") addProduct(id, 1);
    if (button.dataset.cartAction === "decrease") addProduct(id, -1);
    if (button.dataset.cartAction === "remove") {
      delete cart[id];
      renderCart();
    }
  });
  detailDialog.querySelector(".dialog-close").addEventListener("click", () => detailDialog.close());
  checkoutDialog.querySelector(".dialog-close").addEventListener("click", () => checkoutDialog.close());
  detailDialog.querySelector(".detail-add").addEventListener("click", () => {
    addProduct(detailDialog.dataset.product, 1);
    detailDialog.close();
    cartToggle.checked = true;
  });
  detailDialog.querySelector(".detail-buy").addEventListener("click", () => {
    addProduct(detailDialog.dataset.product, cart[detailDialog.dataset.product] ? 0 : 1);
    detailDialog.close();
    openCheckout();
  });
  checkoutButton.addEventListener("click", openCheckout);
  checkoutDialog.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    const payment = new FormData(event.currentTarget).get("payment");
    sessionStorage.setItem("glowly-demo-order", JSON.stringify({
      count: itemCount(),
      total: total(),
      payment
    }));
    Object.keys(cart).forEach(id => delete cart[id]);
    renderCart();
    window.location.href = "?page=thanks";
  });

  renderCart();
  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  const initialCard = requestedProduct && cards.find(card =>
    card.querySelector(".add input").id === `add-${requestedProduct}`
  );
  if (initialCard) openProduct(initialCard);
})();
