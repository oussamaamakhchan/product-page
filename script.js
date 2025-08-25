const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const typeSelect = document.getElementById("typeSelect");
const sizeWrap = document.getElementById("sizeWrap");
const productTypeLabel = document.getElementById("productTypeLabel");
const priceValue = document.getElementById("priceValue");
const priceUnit = document.getElementById("priceUnit");
const buyBtn = document.getElementById("buyBtn");

// Configure your prices/links here
const PRICING = {
  digital: { price: 49, unit: "/one‑time", link: "#" },
  physical:{ price: 79, unit: "",        link: "#" }
};

function applyType(type){
  const cfg = PRICING[type];
  priceValue.textContent = cfg.price;
  priceUnit.textContent  = cfg.unit;
  buyBtn.href = cfg.link; // Replace with Stripe/Gumroad checkout URL
  productTypeLabel.textContent = type === "digital" ? "Digital" : "Physical";
  sizeWrap.classList.toggle("hidden", type !== "physical");
}

typeSelect.addEventListener("change", e => applyType(e.target.value));
applyType(typeSelect.value);
