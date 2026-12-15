// QYURO PAY — konfigurasi kontak
// Ganti nomor di bawah dengan nomor WhatsApp bisnis format internasional tanpa tanda +.
// Contoh Indonesia: 6281234567890
const WHATSAPP_NUMBER = "6285722524363";

// Ganti dengan username Instagram bisnis (tanpa tanda @).
const INSTAGRAM_USERNAME = "qyuro.pay";

const whatsappButton = document.getElementById("whatsappButton");
const instagramLink = document.getElementById("instagramLink");

function buildWhatsAppUrl(message = "Halo QYURO PAY, saya ingin bertanya tentang layanan yang tersedia.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function updateContactLinks() {
  const validNumber = /^62\d{8,13}$/.test(WHATSAPP_NUMBER);
  whatsappButton.href = validNumber ? buildWhatsAppUrl() : "#kontak";
  whatsappButton.addEventListener("click", (event) => {
    if (!validNumber) {
      event.preventDefault();
      alert("Admin belum mengatur nomor WhatsApp. Silakan hubungi pemilik QYURO PAY.");
    }
  });
  instagramLink.href = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
}

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const service = link.dataset.service;
    if (/^62\d{8,13}$/.test(WHATSAPP_NUMBER)) {
      link.href = buildWhatsAppUrl(`Halo QYURO PAY, saya ingin memesan/menanyakan layanan ${service}. Mohon info harga dan ketersediaannya.`);
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
updateContactLinks();
