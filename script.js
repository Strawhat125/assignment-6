// Highlight active nav
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  if (link.href === window.location.href) link.classList.add("active");
});

// ===== PACKAGES PAGE =====
const packages = [
  { id: 1, destination: "Paris", durationDays: 7, basePrice: 1200, season: "Winter" },
  { id: 2, destination: "Bali", durationDays: 5, basePrice: 800, season: "Summer" },
  { id: 3, destination: "Dubai", durationDays: 4, basePrice: 950, season: "Spring" },
  { id: 4, destination: "New York", durationDays: 6, basePrice: 1500, season: "Autumn" }
];

function calculateFinalPrice(pkg) {
  let multiplier = 1;
  switch (pkg.season) {
    case "Summer": multiplier = 1.1; break;
    case "Winter": multiplier = 0.9; break;
    case "Spring": multiplier = 1.05; break;
    case "Autumn": multiplier = 1.0; break;
  }
  const weekendSurcharge = pkg.durationDays > 5 ? 1.1 : 1;
  return (pkg.basePrice * multiplier * weekendSurcharge).toFixed(2);
}

if (document.getElementById("packageTable")) {
  const tbody = document.querySelector("#packageTable tbody");
  packages.forEach(pkg => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${pkg.destination}</td>
      <td>${pkg.durationDays} days</td>
      <td>$${pkg.basePrice}</td>
      <td>${pkg.season}</td>
      <td>$${calculateFinalPrice(pkg)}</td>`;
    tbody.appendChild(row);
  });
}

// ===== BOOKING PAGE =====
if (document.getElementById("bookingForm")) {
  const form = document.getElementById("bookingForm");
  const totalEl = document.getElementById("totalPrice");
  const btn = document.getElementById("bookBtn");

  function computeTotal() {
    const checkIn = new Date(document.getElementById("checkIn").value);
    const checkOut = new Date(document.getElementById("checkOut").value);
    const guests = +document.getElementById("guests").value || 1;
    const promo = document.getElementById("promo").value.trim().toUpperCase();
    const dest = document.getElementById("packageSelect").value;

    if (isNaN(checkIn) || isNaN(checkOut) || checkOut <= checkIn) {
      totalEl.textContent = "0";
      btn.disabled = true;
      return;
    }

    const nights = (checkOut - checkIn) / (1000 * 60 * 60 * 24);
    const pkg = packages.find(p => p.destination === dest);
    let total = calculateFinalPrice(pkg) * nights;

    if (guests > 2) total *= 1.2;
    switch (promo) {
      case "EARLYBIRD": total *= 0.9; break;
      case "SUMMER25": total *= 0.75; break;
    }

    totalEl.textContent = total.toFixed(2);
    btn.disabled = false;
  }

  form.addEventListener("input", computeTotal);
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Booking confirmed! Total: $" + totalEl.textContent);
  });
}

// ===== GALLERY PAGE =====
if (document.querySelector(".gallery")) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const caption = document.getElementById("modalCaption");
  const close = document.getElementById("closeModal");

  document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.dataset.large;
      modalImg.alt = img.alt;
      caption.textContent = img.title;
    });
  });

  close.addEventListener("click", () => modal.style.display = "none");
}
