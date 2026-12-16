// Intro singkat QYURO PAY + latar partikel bintang.
(() => {
  const loader = document.getElementById("pageLoader");
  const percent = document.getElementById("loaderPercent");
  const bar = document.getElementById("loaderBar");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (loader) {
    const start = performance.now();
    const duration = reducedMotion ? 250 : 1150;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      const value = Math.round(eased * 100);
      if (percent) percent.textContent = value;
      if (bar) bar.style.width = value + "%";
      if (progress < 1) requestAnimationFrame(tick);
      else window.setTimeout(() => loader.classList.add("is-hidden"), 100);
    };
    requestAnimationFrame(tick);
  }

  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0, height = 0, stars = [], raf = 0;
  const makeStars = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(125, Math.max(55, Math.floor(width * height / 10500)));
    stars = Array.from({length: count}, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.35 + .25,
      a: Math.random() * .55 + .2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * .018 + .004,
      drift: (Math.random() - .5) * .12
    }));
  };
  let frame = 0;
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const gradient = ctx.createRadialGradient(width * .52, height * .38, 0, width * .52, height * .38, Math.max(width, height) * .75);
    gradient.addColorStop(0, "rgba(12,43,86,.24)");
    gradient.addColorStop(1, "rgba(3,8,19,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    stars.forEach(s => {
      s.phase += s.speed;
      s.y += s.drift;
      if (s.y < -3) s.y = height + 3;
      if (s.y > height + 3) s.y = -3;
      const alpha = s.a * (.68 + Math.sin(s.phase) * .32);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(151,202,255,${alpha})`;
      ctx.shadowBlur = s.r > 1 ? 8 : 3;
      ctx.shadowColor = "rgba(63,151,255,.8)";
      ctx.fill();
    });
    ctx.shadowBlur = 0;
    if (!reducedMotion) raf = requestAnimationFrame(draw);
  };
  makeStars();
  draw();
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); makeStars(); draw(); }, {passive:true});
})();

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
