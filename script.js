const listings = [
  {
    title: "Bayview Residence",
    price: 1250000,
    beds: 3,
    baths: 2.5,
    area: "Harbor Point",
    status: "New",
  },
  {
    title: "Maple Cove Craftsman",
    price: 880000,
    beds: 4,
    baths: 3,
    area: "Maple Cove",
    status: "Open House",
  },
  {
    title: "Seabrook Loft",
    price: 620000,
    beds: 2,
    baths: 2,
    area: "Seabrook",
    status: "Waterfront",
  },
  {
    title: "Riverbend Retreat",
    price: 735000,
    beds: 4,
    baths: 3,
    area: "Riverbend",
    status: "Price Drop",
  },
  {
    title: "Harbor Point Villa",
    price: 1525000,
    beds: 5,
    baths: 4.5,
    area: "Harbor Point",
    status: "Luxury",
  },
];

const formatPrice = (value) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const renderListings = (sort = "priceLow") => {
  const grid = document.getElementById("listingGrid");
  if (!grid) return;

  const sorted = [...listings].sort((a, b) => {
    if (sort === "priceHigh") return b.price - a.price;
    if (sort === "newest") return Math.random() - 0.5; // simple shuffle placeholder
    return a.price - b.price;
  });

  grid.innerHTML = sorted
    .map(
      (item) => `
      <article class="card">
        <div class="pill">${item.status}</div>
        <h3>${item.title}</h3>
        <p class="price">${formatPrice(item.price)}</p>
        <p>${item.beds} bed • ${item.baths} bath</p>
        <p class="lede">${item.area}</p>
        <a class="btn ghost" href="listings.html">View details</a>
      </article>
    `
    )
    .join("");
};

const handleSort = () => {
  const select = document.getElementById("sortSelect");
  if (!select) return;
  renderListings(select.value);
  select.addEventListener("change", (e) => renderListings(e.target.value));
};

const handleContactForm = () => {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Thanks! We will reach out within one business day.";
    form.reset();
  });
};

const handleNavToggle = () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => links.classList.remove("open")));
};

document.addEventListener("DOMContentLoaded", () => {
  renderListings();
  handleSort();
  handleContactForm();
  handleNavToggle();
});

