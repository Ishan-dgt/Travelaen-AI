/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Flights Module
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

const FLIGHT_DATA = [
  { airline:'IndiGo',   code:'6E-208', emoji:'🔵', dep:'06:00', arr:'08:25', dur:'2h 25m', stops:'Non-stop',      price:4850, class:'Economy',  from:'DEL', to:'BOM' },
  { airline:'Air India',code:'AI-660', emoji:'🔴', dep:'07:45', arr:'10:15', dur:'2h 30m', stops:'Non-stop',      price:6200, class:'Economy',  from:'DEL', to:'BOM' },
  { airline:'Vistara',  code:'UK-935', emoji:'🟣', dep:'09:30', arr:'11:50', dur:'2h 20m', stops:'Non-stop',      price:8900, class:'Business', from:'DEL', to:'BOM' },
  { airline:'SpiceJet', code:'SG-116', emoji:'🟠', dep:'12:15', arr:'15:30', dur:'3h 15m', stops:'1 Stop (AMD)',  price:3200, class:'Economy',  from:'DEL', to:'BOM' },
  { airline:'IndiGo',   code:'6E-442', emoji:'🔵', dep:'15:00', arr:'17:20', dur:'2h 20m', stops:'Non-stop',      price:5100, class:'Economy',  from:'DEL', to:'BOM' },
  { airline:'Air India',code:'AI-805', emoji:'🔴', dep:'20:30', arr:'23:00', dur:'2h 30m', stops:'Non-stop',      price:7400, class:'Business', from:'DEL', to:'BOM' },
  { airline:'IndiGo',   code:'6E-312', emoji:'🔵', dep:'05:00', arr:'07:30', dur:'2h 30m', stops:'Non-stop',      price:3900, class:'Economy',  from:'DEL', to:'BOM' },
  { airline:'GoFirst',  code:'G8-114', emoji:'⚪', dep:'17:45', arr:'20:05', dur:'2h 20m', stops:'Non-stop',      price:2980, class:'Economy',  from:'DEL', to:'BOM' },
];

let flightsInit = false;

function initFlights() {
  if (flightsInit) return;
  flightsInit = true;
  renderFlights(FLIGHT_DATA);
  const today = new Date().toISOString().split('T')[0];
  const dateEl = document.getElementById('f-date');
  if (dateEl && !dateEl.value) dateEl.value = today;
}

/* ── Render flight cards ── */
function renderFlights(data) {
  const list = document.getElementById('flight-list');
  if (!list) return;

  if (data.length === 0) {
    list.innerHTML = `<div class="card" style="text-align:center;padding:48px">
      <div style="font-size:48px;margin-bottom:16px">😕</div>
      <div style="font-size:16px;font-weight:700;margin-bottom:8px">No flights found</div>
      <div style="font-size:13px;color:var(--text-muted)">Try adjusting your filters or search dates.</div>
    </div>`;
    return;
  }

  list.innerHTML = data.map((f, i) => `
    <div class="flight-card" onclick="selectFlight(${i})" id="flight-card-${i}">
      <div class="flight-airline">
        <div class="airline-logo">${f.emoji}</div>
        <div>
          <div class="airline-name">${f.airline}</div>
          <div class="flight-num">${f.code}</div>
        </div>
      </div>
      <div>
        <div class="flight-time">${f.dep}</div>
        <div class="flight-airport">${f.from}</div>
      </div>
      <div style="text-align:center">
        <div class="flight-duration">${f.dur}</div>
        <div class="flight-line"></div>
        <div class="flight-stops" style="font-size:10px;color:${f.stops==='Non-stop'?'var(--green)':'var(--orange)'}">${f.stops}</div>
      </div>
      <div>
        <div class="flight-time">${f.arr}</div>
        <div class="flight-airport">${f.to}</div>
      </div>
      <div class="flight-price-section">
        <div class="flight-price">₹${f.price.toLocaleString()}</div>
        <div class="flight-price-note">${f.class} · per adult</div>
        <div style="display:flex;gap:6px;margin-top:8px;justify-content:flex-end;flex-wrap:wrap">
          <button class="btn-sm" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.6);font-size:11px"
            onclick="event.stopPropagation();addToWishlist('${f.emoji}','${f.airline} ${f.code} ${f.from}→${f.to}','₹${f.price.toLocaleString()}')">♡</button>
          <button class="btn-sm btn-cyan" onclick="event.stopPropagation();bookFlight(${i})">Book →</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Select (highlight) a flight ── */
function selectFlight(i) {
  document.querySelectorAll('.flight-card').forEach((el, j) => {
    el.style.borderColor = j === i ? 'var(--cyan)' : '';
    el.style.background  = j === i ? 'rgba(0,245,255,0.04)' : '';
  });
  showToast(`✈ ${FLIGHT_DATA[i].airline} ${FLIGHT_DATA[i].code} selected`, 'info');
}

/* ── Book a flight ── */
function bookFlight(i) {
  const f = FLIGHT_DATA[i];
  showToast(`🔄 Preparing booking for ${f.airline} ${f.code}…`, 'info');
  // Pre-fill payment summary with flight info
  updatePaymentSummary({
    route: `${f.from} → ${f.to}`,
    desc: `${f.airline} ${f.code} · ${f.class} · ${new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}`,
    base: f.price,
    surcharge: Math.round(f.price * 0.08),
    tax: Math.round(f.price * 0.03),
    fee: 150
  });
  setTimeout(() => goTo('payment'), 800);
}

/* ── Swap from/to ── */
function swapFlight() {
  const f = document.getElementById('f-from');
  const t = document.getElementById('f-to');
  if (f && t) [f.value, t.value] = [t.value, f.value];
}

/* ── Search ── */
function searchFlights() {
  const btn = document.querySelector('#page-flights .btn-primary');
  if (btn) { btn.textContent = 'Searching…'; btn.disabled = true; }
  const list = document.getElementById('flight-list');
  if (list) list.innerHTML = `<div style="display:flex;justify-content:center;padding:48px"><div class="loader"></div></div>`;

  setTimeout(() => {
    if (btn) { btn.textContent = 'Search'; btn.disabled = false; }
    renderFlights(FLIGHT_DATA);
    showToast(`✈ ${FLIGHT_DATA.length} flights found`, 'info');
  }, 1000);
}

/* ── Payment summary helper ── */
function updatePaymentSummary(info) {
  const routeEl = document.querySelector('.order-summary .glass-card, .order-summary div[style*="cyan"]');
  // Safely update if elements exist
  const summaryRoute = document.getElementById('summary-route');
  const summaryDesc  = document.getElementById('summary-desc');
  if (summaryRoute) summaryRoute.textContent = info.route;
  if (summaryDesc)  summaryDesc.textContent  = info.desc;
}
