const products = [
  {id:1,name:"Kanchipuram Heritage Silk",category:"Silk",detail:"Pure silk · Antique gold zari",price:8490,tag:"Bestseller",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"The Bridal Heirloom",category:"Bridal",detail:"Traditional weave · Festive red",price:12990,tag:"Wedding edit",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Banarasi Rose Gold",category:"Silk",detail:"Banarasi-inspired · Woven motifs",price:6990,tag:"New arrival",image:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Midnight Designer Drape",category:"Designer",detail:"Contemporary style · Soft finish",price:4590,tag:"Limited edit",image:"https://images.unsplash.com/photo-1610189012906-4c7b8b2d9e6b?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Everyday Chanderi",category:"Cotton",detail:"Lightweight · Easy elegance",price:2490,tag:"Everyday",image:"https://images.unsplash.com/photo-1610030469668-8e9f641aaf9a?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Temple Border Classic",category:"Silk",detail:"Classic border · Rich texture",price:7890,tag:"Craft classic",image:"https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"Celebration Gold",category:"Bridal",detail:"Festive shimmer · Statement pallu",price:9990,tag:"Celebration",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Modern Floral Edit",category:"Designer",detail:"Artful print · Modern drape",price:3890,tag:"Just arrived",image:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85"}
];

let activeFilter = "All";
let cartCount = 0;
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");

// The hero photo below was visible in your screenshot. If another image URL
// fails, reuse this working saree photo instead of showing a broken image.
const FALLBACK_SAREE_IMAGE =
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85";

window.handleImageError = function handleImageError(image) {
  if (image.dataset.fallbackApplied === "true") {
    image.style.visibility = "hidden";
    return;
  }
  image.dataset.fallbackApplied = "true";
  image.classList.add("image-fallback");
  image.src = FALLBACK_SAREE_IMAGE;
};

function money(amount) {
  return new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR", maximumFractionDigits:0}).format(amount);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const visible = products.filter(product => {
    const matchesCategory = activeFilter === "All" || product.category === activeFilter;
    const matchesSearch = `${product.name} ${product.detail} ${product.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (!visible.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:35px;color:#766b64">No sarees found. Try another search.</p>';
    return;
  }

  grid.innerHTML = visible.map(product => `
    <article class="product">
      <div class="product-img">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="handleImageError(this)">
        <span class="tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-meta">${product.detail}</div>
        <div class="price-row">
          <span class="price">${money(product.price)}</span>
          <button class="add" data-add="${product.id}">Add to bag +</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.add));
  cartCount += 1;
  document.getElementById("cartCount").textContent = cartCount;
  showToast(`${product.name} added to your bag`);
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("searchFocus").addEventListener("click", () => {
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  window.setTimeout(() => searchInput.focus(), 450);
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeFilter = link.dataset.categoryLink;
    document.querySelectorAll(".filter").forEach(button => button.classList.toggle("active", button.dataset.filter === activeFilter));
    renderProducts();
  });
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Thank you for joining our list!");
  event.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Subtle reveal animation as sections enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

renderProducts();
