const cart = [];
const cartModal = document.getElementById('cartModal');
const cartItemsContainer = document.getElementById('cartItems');
const totalPrice = document.getElementById('totalPrice');
const cartCount = document.getElementById('cartCount');
const sizePopup = document.getElementById('sizePopup');
let currentProduct = null;

const categoryButtons = document.querySelectorAll('.category-btn');
const products = document.querySelectorAll('.box');

// Category filter
categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.category;
    products.forEach(product => {
      if (category === 'all' || product.dataset.category === category) {
        product.style.display = 'block';
        product.style.opacity = 0;
        setTimeout(() => {
          product.style.opacity = 1;
          product.style.transition = 'opacity 0.4s ease';
        }, 50);
      } else {
        product.style.opacity = 0;
        setTimeout(() => { product.style.display = 'none'; }, 400);
      }
    });
  });
});

// Open size popup on "Add to Cart"
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    currentProduct = btn.dataset.name;

    const premiumMilkteas = ["Matcha","Choco Matcha","Mango","Almond","Red Velvet","Hazelnut","Black Forest","Cheese Cake"];
    const frappes = ["Oreo","Java Chip","Dark Mocha","Coffee Crumble","Caramel Macchiato"];
    const sides = ["Fries","Nachos","Waffles","Burger"];

    const sizeButtons = document.querySelectorAll('.size-option');

    // Sides are added directly
    if (sides.includes(currentProduct)) {
      let sidePrice = 45;
      if (currentProduct === "Fries" || currentProduct === "Waffles") sidePrice = 50;
      if (currentProduct === "Nachos" || currentProduct === "Burger") sidePrice = 60;

      const existingSide = cart.find(item => item.name === currentProduct && item.size === "Regular");
      if (existingSide) existingSide.qty++;
      else cart.push({
        name: currentProduct,
        size: "Regular",
        price: sidePrice,
        qty: 1,
        image: `images/${currentProduct}.jpg`
      });

      updateCart();
      return; // stop here, no popup
    }

    // Set prices by category
    if (premiumMilkteas.includes(currentProduct)) {
      sizeButtons[0].textContent = "Small - ₱45"; sizeButtons[0].dataset.price = "45";
      sizeButtons[1].textContent = "Medium - ₱55"; sizeButtons[1].dataset.price = "55";
      sizeButtons[2].textContent = "Large - ₱65"; sizeButtons[2].dataset.price = "65";
    } else if (frappes.includes(currentProduct)) {
      sizeButtons[0].textContent = "Small - ₱60"; sizeButtons[0].dataset.price = "60";
      sizeButtons[1].textContent = "Medium - ₱70"; sizeButtons[1].dataset.price = "70";
      sizeButtons[2].textContent = "Large - ₱80"; sizeButtons[2].dataset.price = "80";
    } else { // Default
      sizeButtons[0].textContent = "Small - ₱35"; sizeButtons[0].dataset.price = "35";
      sizeButtons[1].textContent = "Medium - ₱45"; sizeButtons[1].dataset.price = "45";
      sizeButtons[2].textContent = "Large - ₱55"; sizeButtons[2].dataset.price = "55";
    }

    // Show popup
    const rect = btn.getBoundingClientRect();
    sizePopup.style.display = 'block';
    sizePopup.style.left = rect.left + 'px';
    sizePopup.style.top = rect.top - 150 + 'px';
  });
});

// Add selected size
document.querySelectorAll('.size-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const size = btn.dataset.size;
    const price = parseInt(btn.dataset.price);

    const existing = cart.find(item => item.name === currentProduct && item.size === size);
    if (existing) existing.qty++;
    else cart.push({
      name: currentProduct,
      size,
      price,
      qty: 1,
      image: `images/${currentProduct}.jpg`
    });

    sizePopup.style.display = 'none';
    updateCart();
  });
});

// Hide popup if click outside
document.addEventListener('click', e => {
  if (!e.target.classList.contains('add-btn') && !sizePopup.contains(e.target)) {
    sizePopup.style.display = 'none';
  }
});

// Open/close cart modal
document.getElementById('cartBtn').onclick = () => { cartModal.style.display = 'flex'; renderCart(); };
document.getElementById('closeCart').onclick = () => { cartModal.style.display = 'none'; };

// Update cart count & render
function updateCart() {
  renderCart();
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

// Render cart in modal
function renderCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty!</p>';
  } else {
    cart.forEach((item, index) => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" width="70" height="70">
        <p><strong>${item.name}</strong> (${item.size}) - ₱${item.price} × ${item.qty}</p>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartItemsContainer.appendChild(div);
    });
  }

  totalPrice.textContent = total;

  // Remove item
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      const item = cart[index];
      if (item.qty > 1) item.qty--;
      else cart.splice(index, 1);
      updateCart();
    });
  });
}

// Checkout button
document.getElementById('checkoutBtn')?.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }

  // Save cart to localStorage for cart.html
  localStorage.setItem('savedCart', JSON.stringify(cart));
  alert('✅ Thank you for your purchase! Redirecting to your order summary...');
  window.location.href = 'cart.html';
});
