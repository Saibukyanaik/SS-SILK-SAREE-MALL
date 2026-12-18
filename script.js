
const products = [
  {
    id: 1,
    name: "Green Kanchipuram Silk",
    category: "Silk",
    detail: "Traditional green and gold",
    price: 8490,
    tag: "Bestseller",
    image: "https://arrssilks.com/cdn/shop/files/arr_m3_jpg.jpg?v=1777986710&width=1200"
  },
  {
    id: 2,
    name: "Royal Red Bridal",
    category: "Bridal",
    detail: "Rich red silk and gold",
    price: 12990,
    tag: "Wedding Edit",
    image: "https://res.cloudinary.com/jerrick/image/upload/c_scale%2Cf_jpg%2Cq_auto/67c0576828460f001df81508.png"
  },
  {
    id: 3,
    name: "Banarasi Gold Zari",
    category: "Silk",
    detail: "Traditional Banarasi weave",
    price: 6990,
    tag: "New Arrival",
    image: "https://www.holyweaves.com/cdn/shop/files/bridal-red-design-faithful-retry.png?v=1774088559&width=2048"
  },
  {
    id: 4,
    name: "Mint Floral Designer",
    category: "Designer",
    detail: "Pastel floral embroidery",
    price: 4590,
    tag: "Limited Edit",
    image: "https://mangaldeep.co.in/cdn/shop/files/7812.jpg?v=1766999398&width=1445"
  },
  {
    id: 5,
    name: "White Handloom Cotton",
    category: "Cotton",
    detail: "Classic handloom style",
    price: 2490,
    tag: "Everyday",
    image: "https://www.indidha.com/cdn/shop/articles/beat-the-heat-in-style-the-ultimate-guide-to-handloom-cotton-sarees-for-summer-2025-41155486.jpg?v=1751176130"
  },
  {
    id: 6,
    name: "Blue Printed Cotton",
    category: "Cotton",
    detail: "Beautiful printed design",
    price: 2890,
    tag: "Craft Classic",
    image: "https://chidiyaa.com/cdn/shop/files/8_6bcf9d67-54d1-467c-855c-f6cdbd503671.jpg?v=1781677462&width=960"
  },
  {
    id: 7,
    name: "Pink Kanchipuram",
    category: "Silk",
    detail: "Pink and gold brocade",
    price: 7890,
    tag: "Celebration",
    image: "https://s3.ap-south-1.amazonaws.com/mahalekshmi-silks-dev/public/uploads/light-hot-pink-kanchipuram-silk-brocade-saree-full-look_1776768018931.jpg"
  },
  {
    id: 8,
    name: "Pastel Pink Designer",
    category: "Designer",
    detail: "Mirror work and embroidery",
    price: 3890,
    tag: "Just Arrived",
    image: "https://pritikavora.com/cdn/shop/files/PVL1554-01_1400x.jpg?v=1770018776"
  }
];

let activeFilter = "All";
let cartCount = 0;

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

window.handleImageError = function (image) {
  image.onerror = null;
  image.src =
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85";
};

function renderProducts() {
  if (!grid) return;

  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      activeFilter === "All" ||
      product.category.toLowerCase() === activeFilter.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.detail.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    grid.innerHTML = `
      <div class="empty-products">
        <h3>No sarees found</h3>
        <p>Try another search or category.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="handleImageError(this)"
        >
        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.detail}</p>

        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <button
            class="add-to-cart"
            data-product-id="${product.id}"
            type="button"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// Category filters
const filters = document.getElementById("filters");

if (filters) {
  filters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    activeFilter =
      button.dataset.category ||
      button.dataset.filter ||
      button.textContent.trim();

    filters.querySelectorAll("button").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProducts();
  });
}

// Add to cart
if (grid) {
  grid.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");
    if (!button) return;

    cartCount++;

    const cartElement = document.getElementById("cartCount");
    if (cartElement) {
      cartElement.textContent = cartCount;
    }

    const product = products.find(
      item => item.id === Number(button.dataset.productId)
    );

    showToast(
      product ? `${product.name} added to your bag!` : "Added to your bag!"
    );
  });
}

// Product search
if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

// Search focus button
const searchFocus = document.getElementById("searchFocus");

if (searchFocus && searchInput) {
  searchFocus.addEventListener("click", () => {
    searchInput.focus();
  });
}

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
    });
  });
}

// Category links
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeFilter = link.dataset.categoryLink;
    renderProducts();

    const shopSection = document.getElementById("shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", event => {
    event.preventDefault();
    showToast("Thank you for subscribing!");
    newsletterForm.reset();
  });
}

// Footer year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Scroll reveal animation
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
  });
}

// Initial product display
renderProducts();
