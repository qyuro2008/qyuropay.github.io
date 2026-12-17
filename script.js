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


// === Form pemesanan QYURO PAY ===
const orderCategory = document.getElementById("orderCategory");
const orderProduct = document.getElementById("orderProduct");
const orderTarget = document.getElementById("orderTarget");
const orderNote = document.getElementById("orderNote");
const orderForm = document.getElementById("orderForm");

const ORDER_OPTIONS = {
  "Pulsa": ["5.000","10.000","15.000","20.000","25.000","50.000","100.000"],
  "Paket Data": ["Paket data 1 GB","Paket data 3 GB","Paket data 5 GB","Paket data 10 GB","Paket data lainnya (konfirmasi admin)"],
  "Token Listrik": ["Token Rp20.000","Token Rp50.000","Token Rp100.000","Token Rp200.000","Token lainnya (konfirmasi admin)"],
  "Top-up E-Wallet": ["DANA","OVO","GoPay","ShopeePay","LinkAja"],
  "Top-up Game": ["Mobile Legends","Free Fire","PUBG Mobile","Game lainnya (konfirmasi admin)"]
};

const TARGET_CONFIG = {
  "Pulsa": ["Nomor HP tujuan","Masukkan nomor HP (contoh: 08xxxxxxxxxx)"],
  "Paket Data": ["Nomor HP tujuan","Masukkan nomor HP (contoh: 08xxxxxxxxxx)"],
  "Token Listrik": ["Nomor meter / ID pelanggan","Masukkan nomor meter atau ID pelanggan"],
  "Top-up E-Wallet": ["Nomor akun / HP tujuan","Masukkan nomor HP akun e-wallet"],
  "Top-up Game": ["User ID / Player ID","Masukkan User ID atau Player ID game"]
};

function refreshOrderProducts() {
  if (!orderCategory || !orderProduct) return;
  const category = orderCategory.value;
  orderProduct.innerHTML = "";
  (ORDER_OPTIONS[category] || []).forEach((item) => {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    orderProduct.appendChild(option);
  });
  const config = TARGET_CONFIG[category] || ["Nomor / ID tujuan","Masukkan data tujuan"];
  document.getElementById("targetLabel").textContent = config[0];
  orderTarget.placeholder = config[1];
  document.getElementById("targetHint").textContent = category === "Top-up Game"
    ? "Untuk beberapa game, admin mungkin perlu meminta server atau zone ID."
    : "Periksa kembali data tujuan sebelum mengirim pesanan.";
  updateOrderSummary();
}

function updateOrderSummary() {
  if (!orderCategory || !orderProduct) return;
  document.getElementById("summaryCategory").textContent = orderCategory.value;
  document.getElementById("summaryProduct").textContent = orderProduct.value;
  document.getElementById("summaryTarget").textContent = orderTarget.value.trim() || "Belum diisi";
}

if (orderCategory) {
  orderCategory.addEventListener("change", refreshOrderProducts);
  orderProduct.addEventListener("change", updateOrderSummary);
  orderTarget.addEventListener("input", updateOrderSummary);
  refreshOrderProducts();
}

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const category = orderCategory.value;
    const product = orderProduct.value;
    const target = orderTarget.value.trim();
    const note = orderNote.value.trim();
    if (!target) {
      orderTarget.focus();
      alert("Silakan isi nomor atau ID tujuan terlebih dahulu.");
      return;
    }
    if (!/^62\d{8,13}$/.test(WHATSAPP_NUMBER)) {
      alert("Nomor WhatsApp admin belum dikonfigurasi dengan benar.");
      return;
    }
    const message = [
      "Halo QYURO PAY, saya ingin memesan:",
      "",
      "Kategori: " + category,
      "Produk/Nominal: " + product,
      TARGET_CONFIG[category][0] + ": " + target,
      note ? "Catatan: " + note : "",
      "",
      "Mohon konfirmasi ketersediaan dan total harga sebelum saya melakukan pembayaran."
    ].filter(Boolean).join("\n");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener");
  });
}


// === Interactive voxel mascot: cursor, scroll, product selection, checkout ===
(() => {
  const mascot = document.getElementById("qMascot");
  const character = document.getElementById("voxelCharacter");
  const bubble = document.getElementById("mascotBubble");
  if (!mascot || !character || !bubble) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let bubbleTimer;
  const say = (message, mood = "") => {
    bubble.textContent = message;
    mascot.classList.remove("is-happy", "is-pointing", "is-thinking", "is-talking");
    if (mood) mascot.classList.add(mood);
    mascot.classList.add("is-talking");
    window.clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => {
      mascot.classList.remove("is-talking", "is-happy", "is-pointing", "is-thinking");
    }, 2600);
  };

  if (!prefersReduced) {
    let lastMove = 0;
    document.addEventListener("mousemove", (event) => {
      const now = performance.now();
      if (now - lastMove < 35) return;
      lastMove = now;
      const rect = character.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + 42;
      const dx = Math.max(-5, Math.min(5, (event.clientX - centerX) / 34));
      const dy = Math.max(-3, Math.min(3, (event.clientY - centerY) / 48));
      character.style.transform = `translate(${dx}px,${dy}px)`;
      character.querySelectorAll(".eye").forEach((eye) => {
        eye.style.transform = `translate(${dx * .35}px,${dy * .3}px)`;
      });
    }, {passive:true});
  }

  let scrollCue = 0;
  window.addEventListener("scroll", () => {
    const current = window.scrollY;
    if (Math.abs(current - scrollCue) < 180) return;
    scrollCue = current;
    const services = document.getElementById("layanan");
    const order = document.getElementById("pesan");
    if (order && order.getBoundingClientRect().top < window.innerHeight * .65) {
      say("Pilih produk yang kamu butuhkan ya.", "is-pointing");
    } else if (services && services.getBoundingClientRect().top < window.innerHeight * .65) {
      say("Cek layanan yang tersedia di sini!", "is-pointing");
    }
  }, {passive:true});

  document.querySelectorAll(".service-card, [data-service]").forEach((item) => {
    item.addEventListener("mouseenter", () => say("Mau pesan layanan ini? Klik untuk mulai.", "is-pointing"));
    item.addEventListener("focus", () => say("Mau pesan layanan ini? Klik untuk mulai.", "is-pointing"));
  });

  const category = document.getElementById("orderCategory");
  const product = document.getElementById("orderProduct");
  if (category) category.addEventListener("change", () => say("Sip, kategorinya sudah dipilih.", "is-thinking"));
  if (product) product.addEventListener("change", () => say("Pilihan produk sudah dicatat. Lanjut isi tujuan ya.", "is-pointing"));

  const form = document.getElementById("orderForm");
  if (form) form.addEventListener("submit", () => {
    if (form.checkValidity()) say("Siap! Pesananmu diteruskan ke admin.", "is-happy");
  });

  mascot.addEventListener("mouseenter", () => say("Aku maskot QYURO PAY. Siap bantu!", "is-happy"));
  mascot.addEventListener("click", () => say("Pilih layanan, isi data, lalu konfirmasi lewat WhatsApp.", "is-talking"));
})();
