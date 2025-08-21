// ---- HEADER ----
function renderHeader(headerData) {
  const header = document.getElementById("header");

  // Logo
  const logo = `<div class="logo"><img src="${headerData.logo}" alt="Logo"></div>`;

  // Menu items
  const menuItems = headerData.menu
    .map((item) => `<li><a href="${item.link}">${item.title}</a></li>`)
    .join("");

  const nav = `<nav class="bg-nav-mobie"><ul>${menuItems}</ul></nav>`;

  // CTA
  const cta = `<a href="${headerData.cta.link}" class="btn-hero">${headerData.cta.text}</a>`;

  // Toggle menu cho mobile
  const toggle = `<div class="menu-toggle"><i class="fas fa-bars"></i></div>`;

  // Overlay
  const overlay = `<div class="overlay"></div>`;

  // Render vào header
  header.innerHTML = `
    <div class="header-container">
      ${logo}
      ${nav}
      ${cta}
      ${toggle}
    </div>
    ${overlay}
  `;

  // Bắt sự kiện toggle menu
  const navEl = header.querySelector("nav");
  const toggleEl = header.querySelector(".menu-toggle");
  const overlayEl = header.querySelector(".overlay");

  toggleEl.addEventListener("click", () => {
    navEl.classList.toggle("active");
    overlayEl.classList.toggle("active");
  });

  // Ấn overlay thì đóng menu
  overlayEl.addEventListener("click", () => {
    navEl.classList.remove("active");
    overlayEl.classList.remove("active");
  });
}
// ---- HERO ----
function renderHero(heroData) {
  const hero = document.getElementById("hero");

  hero.innerHTML = `
    <div class="hero-wrapper">
      <div class="hero-content">
        <h1>${heroData.title}</h1>
        <p>${heroData.subtitle}</p>
        <a href="#roadmap" class="btn-hero">${heroData.buttonText}</a>
      </div>

      <div class="hero-3d">
        <model-viewer 
          src="assets/images/bees_and_honey_combs.glb" 
          alt="3D Bee Model"
          auto-rotate 
          camera-controls 
          ar
          style="width:100%; height:400px;">
        </model-viewer>
      </div>
    </div>
  `;
}

// ---- ROADMAP ----
function renderRoadmap(roadmapData) {
  const roadmap = document.getElementById("roadmap-steps");
  roadmap.innerHTML = ""; // clear cũ nếu có

  roadmapData.forEach((step, index) => {
    const div = document.createElement("div");
    div.className = `step step-${index + 1}`;
    div.innerHTML = `
      <div class="step-number">${index + 1}</div>
      <div class="step-content">
        <strong>${step.title}</strong><br>
        ${step.desc}
      </div>
    `;
    roadmap.appendChild(div);
  });
}

// ---- PRODUCTS ----
function renderProducts(productsData) {
  const products = document.getElementById("product-list");
  products.innerHTML = "";
  productsData.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = p;
    products.appendChild(card);
  });
}

// ---- GALLERY ----
function renderGallery(galleryData) {
  const gallery = document.getElementById("gallery-list");
  gallery.innerHTML = "";
  galleryData.forEach((src) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.style.backgroundImage = `url(${src})`;
    div.style.backgroundSize = "cover";
    div.style.backgroundPosition = "center";
    gallery.appendChild(div);
  });
}

// Hiệu ứng header khi cuộn
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// --- Scroll to top button ---
function initScrollToTopButton() {
  const btnTop = document.querySelector(".btn-top");
  if (!btnTop) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      btnTop.classList.add("show");
    } else {
      btnTop.classList.remove("show");
    }
  });

  btnTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function startShakeLoop(selector, interval) {
  const el = document.querySelector(selector);
  if (!el) return;

  setInterval(() => {
    el.classList.add("shake");
    setTimeout(() => el.classList.remove("shake"), 600);
  }, interval);
}

// ---- MAIN ----
async function loadData() {
  try {
    const res = await fetch("assets/json/main.json");
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const data = await res.json();

    // Gọi các hàm con
    renderHeader(data.header);
    renderHero(data.hero);
    renderRoadmap(data.roadmap);
    renderProducts(data.products);
    renderGallery(data.gallery);

    initScrollToTopButton();
    startShakeLoop(".btn-call", 1000);
    startShakeLoop(".btn-zalo", 1300);
  } catch (error) {
    console.error("Lỗi load dữ liệu JSON:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadData);
