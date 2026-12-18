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
    gradient.addColorStop(0, "rgba(150,156,165,.10)");
    gradient.addColorStop(1, "rgba(17,18,20,0)");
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
      ctx.fillStyle = `rgba(205,210,217,${alpha * .72})`;
      ctx.shadowBlur = s.r > 1 ? 8 : 3;
      ctx.shadowColor = "rgba(190,198,208,.45)";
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
if (menuToggle && navLinks) menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
if (navLinks) navLinks.querySelectorAll("a").forEach((link) => {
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
const orderServer = document.getElementById("orderServer");
const serverGroup = document.getElementById("serverGroup");
const orderNote = document.getElementById("orderNote");
const orderForm = document.getElementById("orderForm");

const ORDER_OPTIONS = {
  "Pulsa": ["5.000","10.000","15.000","20.000","25.000","50.000","100.000"],
  "Paket Data": ["Paket data 1 GB","Paket data 3 GB","Paket data 5 GB","Paket data 10 GB","Paket data lainnya (konfirmasi admin)"],
  "Token Listrik": ["Token Rp20.000","Token Rp50.000","Token Rp100.000","Token Rp200.000","Token lainnya (konfirmasi admin)"],
  "Top-up E-Wallet": ["DANA","OVO","GoPay","ShopeePay"],
  "Convert E-Wallet": [
    "GoPay ke DANA","DANA ke GoPay","GoPay ke OVO","OVO ke GoPay",
    "ShopeePay ke DANA","DANA ke ShopeePay","ShopeePay ke OVO","OVO ke ShopeePay",
    "DANA ke OVO","OVO ke DANA","Lainnya (tulis di catatan)"
  ],
  "Cash ↔ E-Wallet": [
    "E-Wallet to Cash — GoPay","E-Wallet to Cash — DANA","E-Wallet to Cash — OVO","E-Wallet to Cash — ShopeePay",
    "Cash to E-Wallet — GoPay","Cash to E-Wallet — DANA","Cash to E-Wallet — OVO","Cash to E-Wallet — ShopeePay"
  ],
  "Top-up Game": ["Mobile Legends","Free Fire","PUBG Mobile","Game lainnya (konfirmasi admin)"]
};

const TARGET_CONFIG = {
  "Pulsa": ["Nomor HP tujuan","Masukkan nomor HP (contoh: 08xxxxxxxxxx)"],
  "Paket Data": ["Nomor HP tujuan","Masukkan nomor HP (contoh: 08xxxxxxxxxx)"],
  "Token Listrik": ["Nomor meter / ID pelanggan","Masukkan nomor meter atau ID pelanggan"],
  "Top-up E-Wallet": ["Nomor akun / HP tujuan","Masukkan nomor HP akun e-wallet"],
  "Convert E-Wallet": ["Nomor akun / HP pengirim dan penerima","Tulis nomor akun/HP kedua e-wallet di sini"],
  "Cash ↔ E-Wallet": ["Detail akun dan area COD","Tulis nomor akun e-wallet serta area/jadwal pertemuan"],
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
  const hint = {
    "Top-up Game": "Untuk beberapa game, admin mungkin perlu meminta server atau zone ID.",
    "Convert E-Wallet": "Cantumkan nomor/akun asal dan tujuan. Admin akan mengonfirmasi biaya dan ketersediaan.",
    "Cash ↔ E-Wallet": "Khusus offline. Cantumkan area dan waktu pertemuan; jangan kirim PIN atau OTP."
  };
  document.getElementById("targetHint").textContent = hint[category] || "Periksa kembali data tujuan sebelum mengirim pesanan.";
  updateGameServerField();
  updateOrderSummary();
}

function updateGameServerField() {
  if (!serverGroup || !orderServer) return;
  const isMobileLegends = orderCategory.value === "Top-up Game" && orderProduct.value === "Mobile Legends";
  serverGroup.hidden = !isMobileLegends;
  orderServer.required = isMobileLegends;
  if (!isMobileLegends) orderServer.value = "";
}

function updateOrderSummary() {
  if (!orderCategory || !orderProduct) return;
  document.getElementById("summaryCategory").textContent = orderCategory.value;
  document.getElementById("summaryProduct").textContent = orderProduct.value;
  const target = orderTarget.value.trim() || "Belum diisi";
  const server = serverGroup && !serverGroup.hidden && orderServer.value.trim()
    ? " (Zone ID: " + orderServer.value.trim() + ")"
    : "";
  document.getElementById("summaryTarget").textContent = target + server;
}

if (orderCategory) {
  orderCategory.addEventListener("change", refreshOrderProducts);
  orderProduct.addEventListener("change", () => {
    updateGameServerField();
    updateOrderSummary();
  });
  orderTarget.addEventListener("input", updateOrderSummary);
  if (orderServer) orderServer.addEventListener("input", updateOrderSummary);
  refreshOrderProducts();
}

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const category = orderCategory.value;
    const product = orderProduct.value;
    const target = orderTarget.value.trim();
    const server = serverGroup && !serverGroup.hidden ? orderServer.value.trim() : "";
    const note = orderNote.value.trim();
    if (!target) {
      orderTarget.focus();
      alert("Silakan isi nomor atau ID tujuan terlebih dahulu.");
      return;
    }
    if (serverGroup && !serverGroup.hidden && !server) {
      orderServer.focus();
      alert("Silakan isi Zone ID / Server ID Mobile Legends.");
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
      (TARGET_CONFIG[category]?.[0] || "Detail tujuan") + ": " + target,
      server ? "Zone ID / Server ID: " + server : "",
      note ? "Catatan: " + note : "",
      "",
      "Mohon konfirmasi ketersediaan dan total harga sebelum saya melakukan pembayaran."
    ].filter(Boolean).join("\n");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener");
  });
}


// Interaksi maskot: arah pandang mengikuti pointer, pose merespons layanan dan pesanan.
(() => {
  const stage = document.querySelector('.mascot-stage');
  const mascot = document.getElementById('heroMascot');
  const chat = document.getElementById('mascotChat');
  if (!stage || !mascot) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      mascot.style.setProperty('--look-x', `${Math.max(-9, Math.min(9, x * 18))}px`);
      mascot.style.setProperty('--look-y', `${Math.max(-5, Math.min(5, y * 10))}px`);
    }, {passive:true});
    stage.addEventListener('pointerleave', () => {
      mascot.style.setProperty('--look-x', '0px'); mascot.style.setProperty('--look-y', '0px');
    });
  }
  const react = (message, mode='is-happy') => {
    stage.classList.remove('is-happy','is-thinking');
    stage.classList.add(mode);
    if (chat) chat.querySelector('small').textContent = message;
    window.setTimeout(() => stage.classList.remove(mode), 1500);
  };
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => react(`Lagi cari ${card.querySelector('h3')?.textContent || 'layanan'}? Pilih aja, ya.`, 'is-thinking'));
    card.addEventListener('focusin', () => react('Yuk, pilih layanan yang kamu butuhkan.', 'is-thinking'));
  });
  const orderForm = document.getElementById('orderForm');
  if (orderForm) orderForm.addEventListener('submit', () => react('Pesanan siap dikirim! Pastikan datanya sudah benar.'));
  document.querySelectorAll('.hero-actions a, .nav-cta').forEach(link => link.addEventListener('click', () => react('Siap bantu! Kita lanjut ke pemesanan.')));
})();


// Reveal halus saat bagian website mulai terlihat.
(() => {
  const targets = document.querySelectorAll(
    ".hero-copy,.section-heading,.service-card,.order-form,.order-summary,.about-art,.about-copy,.step,.contact-panel"
  );
  if (!targets.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("reveal-ready");
  targets.forEach((el, index) => {
    el.classList.add("reveal");
    if (el.classList.contains("service-card") || el.classList.contains("step")) {
      el.style.transitionDelay = `${(index % 4) * 70}ms`;
    }
  });
  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  targets.forEach(el => observer.observe(el));
})();
