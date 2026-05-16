/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Main JS (Navigation, Particles, Utilities)
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ── Global State ── */
window.currentPage = 'home';

/* ── Navigation ── */
const ALL_PAGES = ['home','flights','trains','buses','payment','dashboard','admin','analytics','contact'];

function goTo(page) {
  ALL_PAGES.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.remove('active');
    const nl = document.getElementById('nav-' + p);
    if (nl) nl.classList.remove('active');
  });

  const target = document.getElementById('page-' + page);
  if (target) { target.classList.add('active'); window.currentPage = page; }

  const navLink = document.getElementById('nav-' + page);
  if (navLink) navLink.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Page init hooks
  if (page === 'flights'   && typeof initFlights   === 'function') initFlights();
  if (page === 'trains'    && typeof initTrains    === 'function') initTrains();
  if (page === 'buses'     && typeof initBuses     === 'function') initBuses();
  if (page === 'dashboard' && typeof initDashboard === 'function') initDashboard();
  if (page === 'admin'     && typeof initAdmin     === 'function') initAdmin();
  if (page === 'analytics' && typeof initAnalytics === 'function') initAnalytics();
  if (page === 'contact'   && typeof initFAQ       === 'function') initFAQ();

  // Stop analytics realtime feed when navigating away
  if (page !== 'analytics' && window.realtimeInterval) {
    clearInterval(window.realtimeInterval);
    window.realtimeInterval = null;
    window.analyticsInit = false;
  }

  // Set today's date on date inputs
  const today = new Date().toISOString().split('T')[0];
  ['depart-date', 'f-date', 't-date'].forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.value) el.value = today;
  });
}

function showPayment() { goTo('payment'); }

/* ── Mobile Nav ── */
function toggleMobile() {
  document.getElementById('mobile-drawer').classList.toggle('open');
}
function closeMobile() {
  document.getElementById('mobile-drawer').classList.remove('open');
}

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  // Scroll progress bar
  const scrollTop = document.documentElement.scrollTop;
  const docH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;
  const bar = document.getElementById('scroll-progress');
  if (bar) bar.style.width = pct + '%';
});

/* ── Toast ── */
function showToast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

/* ── Modal ── */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

/* ── Intersection observer for animations ── */
const animObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.anim-up, .anim-left, .anim-right, .anim-scale')
  .forEach(el => animObserver.observe(el));

/* ── Animated counters ── */
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 80;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current >= 1_000_000
        ? (current / 1_000_000).toFixed(1) + 'M+'
        : current >= 1000
        ? Math.round(current).toLocaleString() + '+'
        : Math.round(current);
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); statsObserver.disconnect(); } });
}, { threshold: 0.3 });
const statsEl = document.querySelector('.stats-row');
if (statsEl) statsObserver.observe(statsEl);

/* ── Particles ── */
const pCanvas = document.getElementById('particles-canvas');
if (pCanvas) {
  const pCtx = pCanvas.getContext('2d');
  const COLORS = ['#00F5FF','#BF00FF','#0080FF','#00FF88'];
  let particles = [];
  const mouse = { x: -999, y: -999 };

  function resizeP() { pCanvas.width = innerWidth; pCanvas.height = innerHeight; }
  resizeP();
  window.addEventListener('resize', resizeP);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function mkParticle() {
    const maxLife = 250 + Math.random() * 350;
    return {
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35 - .08,
      size: Math.random() * 1.8 + .4,
      opacity: Math.random() * .45 + .08,
      color: COLORS[Math.floor(Math.random() * 4)],
      life: Math.random() * maxLife,
      maxLife
    };
  }
  particles = Array.from({ length: 75 }, mkParticle);

  (function animParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    particles.forEach((p, i) => {
      const dx = mouse.x - p.x, dy = mouse.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 180) { p.vx += (dx / dist) * .008; p.vy += (dy / dist) * .008; }
      p.vx *= .992; p.vy *= .992; p.x += p.vx; p.y += p.vy; p.life++;
      const lr = p.life / p.maxLife;
      const alpha = p.opacity * Math.min(lr * 5, 1) * Math.max(1 - (lr - .7) * 3.33, 0);
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      pCtx.fillStyle = p.color + Math.round(alpha * 255).toString(16).padStart(2, '0');
      pCtx.fill();
      // Connections
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j], d = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (d < 110) {
          pCtx.beginPath(); pCtx.moveTo(p.x, p.y); pCtx.lineTo(p2.x, p2.y);
          pCtx.strokeStyle = `rgba(0,245,255,${(1 - d / 110) * .08 * alpha})`;
          pCtx.lineWidth = .4; pCtx.stroke();
        }
      }
      if (p.life >= p.maxLife || p.x < -50 || p.x > pCanvas.width + 50 || p.y < -50 || p.y > pCanvas.height + 50)
        particles[i] = mkParticle();
    });
    requestAnimationFrame(animParticles);
  })();
}

/* ── Home search widget ── */
window.searchMode = 'flights';
function setMode(mode, el) {
  window.searchMode = mode;
  document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const isHotel = mode === 'hotels';
  const fl = document.getElementById('from-label');
  const tl = document.getElementById('to-label');
  const dl = document.getElementById('depart-label');
  const tr = document.getElementById('trip-types');
  if (fl) fl.textContent = isHotel ? 'Destination' : 'From';
  if (tl) tl.textContent = isHotel ? 'Destination' : 'To';
  if (dl) dl.textContent = isHotel ? 'Check-in' : 'Depart';
  if (tr) tr.style.display = isHotel ? 'none' : 'flex';
}
function setTrip(type, el) {
  document.querySelectorAll('.trip-radio').forEach(r => r.classList.remove('active'));
  el.classList.add('active');
}
function swapLocations() {
  const f = document.getElementById('from-input');
  const t = document.getElementById('to-input');
  if (f && t) [f.value, t.value] = [t.value, f.value];
}
function handleSearch() {
  const btn = document.getElementById('search-btn');
  if (btn) btn.textContent = 'Searching...';
  setTimeout(() => {
    if (btn) btn.textContent = '🔍 Search';
    if      (window.searchMode === 'trains')  goTo('trains');
    else if (window.searchMode === 'buses' || window.searchMode === 'packages') goTo('buses');
    else     goTo('flights');
  }, 800);
}

/* ── Dark / Light mode ── */
let _isDark = true;
function toggleDarkMode() {
  _isDark = !_isDark;
  document.body.classList.toggle('light-mode', !_isDark);
  const btn = document.getElementById('dark-toggle');
  if (btn) btn.textContent = _isDark ? '🌙' : '☀️';
  showToast(_isDark ? '🌙 Dark mode on' : '☀️ Light mode on', 'info');
}

/* ── Notifications ── */
let _notifOpen = false;
function toggleNotif(e) {
  e.stopPropagation();
  _notifOpen = !_notifOpen;
  document.getElementById('notif-panel').classList.toggle('open', _notifOpen);
  if (_notifOpen) {
    const badge = document.getElementById('notif-count');
    if (badge) badge.style.display = 'none';
  }
}
function clearNotifs() {
  const list = document.getElementById('notif-list');
  if (list) list.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13px">🎉 All caught up!</div>`;
  showToast('✅ All notifications cleared', 'success');
}
document.addEventListener('click', e => {
  const panel = document.getElementById('notif-panel');
  if (_notifOpen && panel && !panel.contains(e.target)) {
    _notifOpen = false;
    panel.classList.remove('open');
  }
});

/* ── Wishlist ── */
window.wishlist = [
  { emoji: '🗼', name: 'Paris Holiday Package',   price: '₹52,000' },
  { emoji: '🗾', name: 'Tokyo Flights · Jan 2026', price: '₹48,000' },
  { emoji: '🌴', name: 'Goa Beach Tour · 5N6D',   price: '₹12,500' },
];
function openWishlist() {
  renderWishlist();
  document.getElementById('wishlist-modal').classList.add('open');
}
function renderWishlist() {
  const c = document.getElementById('wishlist-items');
  if (!c) return;
  if (window.wishlist.length === 0) {
    c.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-muted)">Your wishlist is empty!</div>';
    return;
  }
  c.innerHTML = window.wishlist.map((w, i) => `
    <div class="wishlist-item">
      <div class="wishlist-emoji">${w.emoji}</div>
      <div class="wishlist-info">
        <div class="wishlist-name">${w.name}</div>
        <div class="wishlist-price">${w.price}</div>
      </div>
      <button class="wishlist-remove" onclick="removeWishlist(${i})" title="Remove">✕</button>
      <button class="btn-sm btn-cyan" onclick="closeModal('wishlist-modal');goTo('flights')">Book →</button>
    </div>
  `).join('');
}
function removeWishlist(i) {
  window.wishlist.splice(i, 1);
  renderWishlist();
  showToast('💔 Removed from wishlist', 'info');
}
function addToWishlist(emoji, name, price) {
  if (window.wishlist.some(w => w.name === name)) {
    showToast('❤️ Already in wishlist!', 'info');
    return;
  }
  window.wishlist.push({ emoji, name, price });
  showToast('❤️ Added to wishlist!', 'success');
}

/* ── Fare Calendar ── */
function showFareCalendar() {
  const grid = document.getElementById('fare-cal-grid');
  if (!grid) return;
  const fares = [null,null,3600,4200,5800,3900,3200,4100,5200,3800,3200,3500,
    6200,4400,3100,3900,4800,3600,3000,3400,5100,3700,3100,3800,5600,6800,5200,3200,4200,3600,null];
  const minF = Math.min(...fares.filter(Boolean));
  const maxF = Math.max(...fares.filter(Boolean));
  grid.innerHTML = fares.map((f, i) => f === null
    ? '<div class="price-cal-day"></div>'
    : `<div class="price-cal-day ${f<=minF+1000?'cheap':f>=maxF-1000?'expensive':'mid'}" onclick="this.classList.add('selected')">
        <div style="font-size:11px">${i}</div>
        <div class="price-cal-price ${f<=minF+1000?'cheap':f>=maxF-1000?'expensive':'mid'}">₹${(f/1000).toFixed(1)}k</div>
      </div>`
  ).join('');
  document.getElementById('fare-cal-modal').classList.add('open');
}

/* ── Boarding pass ── */
function showBoardingPass() {
  document.getElementById('boarding-pass-modal').classList.add('open');
}

/* ── Keyboard shortcuts ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    const cw = document.getElementById('chat-window');
    if (cw && cw.classList.contains('open') && typeof closeChat === 'function') closeChat();
    if (_notifOpen) { _notifOpen = false; document.getElementById('notif-panel').classList.remove('open'); }
  }
  if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    if (typeof openChat === 'function') openChat();
  }
});

/* ── Filter chips (Flights) ── */
document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', function () {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    if (typeof FLIGHT_DATA === 'undefined' || typeof renderFlights !== 'function') return;
    let sorted = [...FLIGHT_DATA];
    const txt = this.textContent.trim();
    if      (txt === 'Cheapest')     sorted.sort((a,b) => a.price - b.price);
    else if (txt === 'Fastest')      sorted.sort((a,b) => a.dur.localeCompare(b.dur));
    else if (txt === 'Early Morning') sorted = sorted.filter(f => parseInt(f.dep) < 9);
    else if (txt === 'Night Flights') sorted = sorted.filter(f => parseInt(f.dep) >= 18);
    renderFlights(sorted.length ? sorted : FLIGHT_DATA);
  });
});

/* ── Auto welcome toasts ── */
setTimeout(() => showToast('👋 Welcome to TravelGen AI! Press / to open AI assistant', 'info'), 2000);
setTimeout(() => showToast('📉 Price Alert: DEL→GOI flights dropped by ₹620 today!', 'success'), 4500);
