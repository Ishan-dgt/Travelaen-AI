/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Trains Module (IRCTC Style)
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

const TRAIN_DATA = [
  {
    num:'12951', name:'Mumbai Rajdhani Express',
    dep:'16:35', arr:'08:15+1', dur:'15h 40m', days:'Mon Wed Fri Sun',
    avail:{ SL:'AVL 120', _3A:'AVL 45', _2A:'AVL 12', _1A:'AVL 4',  CC:'N/A', EC:'N/A' },
    fare: { SL:580,       _3A:1265,     _2A:1840,     _1A:3200,     CC:0,     EC:0 }
  },
  {
    num:'12953', name:'August Kranti Rajdhani',
    dep:'17:40', arr:'10:55+1', dur:'17h 15m', days:'Tue Thu Sat',
    avail:{ SL:'WL 12', _3A:'AVL 8', _2A:'WL 3', _1A:'AVL 2', CC:'N/A', EC:'N/A' },
    fare: { SL:580,     _3A:1265,    _2A:1840,   _1A:3200,    CC:0,     EC:0 }
  },
  {
    num:'12909', name:'Garib Rath Express',
    dep:'15:30', arr:'11:10+1', dur:'19h 40m', days:'Daily',
    avail:{ SL:'AVL 280', _3A:'AVL 62', _2A:'N/A', _1A:'N/A', CC:'N/A', EC:'N/A' },
    fare: { SL:380,       _3A:840,      _2A:0,     _1A:0,     CC:0,     EC:0 }
  },
  {
    num:'12137', name:'Punjab Mail',
    dep:'23:20', arr:'21:45+1', dur:'22h 25m', days:'Daily',
    avail:{ SL:'AVL 340', _3A:'AVL 78', _2A:'AVL 22', _1A:'N/A', CC:'N/A', EC:'N/A' },
    fare: { SL:420,       _3A:1100,     _2A:1650,     _1A:0,     CC:0,     EC:0 }
  },
  {
    num:'12263', name:'Pune Duronto Express',
    dep:'11:05', arr:'19:55', dur:'8h 50m', days:'Mon Wed Fri',
    avail:{ SL:'N/A', _3A:'AVL 32', _2A:'AVL 8', _1A:'AVL 3', CC:'N/A', EC:'N/A' },
    fare: { SL:0,     _3A:1380,    _2A:1960,   _1A:3400,    CC:0,    EC:0 }
  },
];

let trainsInit    = false;
let selectedSeats = [];

function initTrains() {
  if (trainsInit) return;
  trainsInit = true;
  renderTrains(TRAIN_DATA);
  initSeatMap();
  const today = new Date().toISOString().split('T')[0];
  const dateEl = document.getElementById('t-date');
  if (dateEl && !dateEl.value) dateEl.value = today;
}

/* ── Render train cards ── */
function renderTrains(data) {
  const list = document.getElementById('train-list');
  if (!list) return;
  const classes = ['SL','3A','2A','1A','CC','EC'];
  const keys    = ['SL','_3A','_2A','_1A','CC','EC'];

  list.innerHTML = data.map((t, i) => `
    <div class="train-card">
      <div class="train-top" style="display:grid;grid-template-columns:auto 1fr auto 1fr auto;gap:16px;align-items:center;margin-bottom:16px">
        <div class="train-num-badge">
          <div class="train-num">${t.num}</div>
          <div style="font-size:10px;color:var(--text-muted);max-width:80px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.name}</div>
        </div>
        <div><div class="train-time">${t.dep}</div><div class="train-station">NDLS</div></div>
        <div style="display:flex;align-items:center;gap:4px;flex:1;position:relative;padding:0 8px">
          <div class="route-dot"></div>
          <div style="position:relative;flex:1">
            <div class="route-line"></div>
            <div style="position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:11px;color:var(--text-muted);white-space:nowrap">${t.dur}</div>
          </div>
          <div class="route-dot"></div>
        </div>
        <div><div class="train-time">${t.arr}</div><div class="train-station">CSTM</div></div>
        <div style="text-align:right;font-size:12px">
          <span style="color:var(--text-muted)">Runs: </span><strong>${t.days}</strong>
        </div>
      </div>
      <div class="avail-row">
        ${keys.map((k, j) => `
          <div class="avail-box" onclick="selectClass(this)">
            <div class="avail-class">${classes[j]}</div>
            <div class="avail-seats ${t.avail[k]==='N/A'?'avail-na':t.avail[k].startsWith('WL')?'avail-wl':''}">${t.avail[k]}</div>
            <div class="avail-fare">${t.fare[k] ? '₹'+t.fare[k] : '—'}</div>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
        <button class="btn-sm btn-cyan" onclick="openSeatMap(${i})">💺 Book Tickets →</button>
        <button class="btn-sm btn-ghost" onclick="trackTrain('${t.num}')">📡 Live Status</button>
        <button class="btn-sm btn-ghost" onclick="addToWishlist('🚂','${t.name} (${t.num})','₹${t.fare._3A||t.fare.SL}')">♡ Wishlist</button>
      </div>
    </div>
  `).join('');
}

function selectClass(el) {
  const parent = el.parentElement;
  parent.querySelectorAll('.avail-box').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

/* ── Tab switching ── */
function switchTrainTab(tab, el) {
  ['search','pnr','live','seats'].forEach(t => {
    const el2 = document.getElementById('train-tab-' + t);
    if (el2) el2.style.display = (t === tab) ? 'block' : 'none';
  });
  document.querySelectorAll('#page-trains .tab-btn').forEach(b => b.classList.remove('active'));
  if (el) {
    el.classList.add('active');
  } else {
    const idx = ['search','pnr','live','seats'].indexOf(tab);
    const btns = document.querySelectorAll('#page-trains .tab-btn');
    if (btns[idx]) btns[idx].classList.add('active');
  }
}

/* ── Swap stations ── */
function swapTrain() {
  const f = document.getElementById('t-from');
  const t = document.getElementById('t-to');
  if (f && t) [f.value, t.value] = [t.value, f.value];
}

/* ── Search ── */
function searchTrains() {
  const btn = document.querySelector('#page-trains .btn-primary');
  if (btn) { btn.textContent = 'Searching…'; btn.disabled = true; }
  const list = document.getElementById('train-list');
  if (list) list.innerHTML = `<div style="display:flex;justify-content:center;padding:48px"><div class="loader"></div></div>`;
  setTimeout(() => {
    if (btn) { btn.textContent = 'Search'; btn.disabled = false; }
    renderTrains(TRAIN_DATA);
    showToast(`🚂 ${TRAIN_DATA.length} trains found`, 'info');
  }, 1000);
}

/* ── PNR checker ── */
function checkPNR() {
  const val = document.getElementById('pnr-input').value.trim();
  if (!val || val.length < 10) { showToast('⚠ Enter a valid 10-digit PNR', 'error'); return; }
  showToast('🔍 Fetching PNR status…', 'info');
  setTimeout(() => {
    document.getElementById('pnr-result').style.display = 'block';
    showToast('✅ PNR status found!', 'success');
  }, 1200);
}

/* ── Live status ── */
function showLiveStatus() {
  const val = document.getElementById('live-train-num').value.trim();
  if (!val) { showToast('⚠ Enter a train number', 'error'); return; }
  showToast('📡 Fetching live location…', 'info');
  setTimeout(() => {
    document.getElementById('live-status-result').style.display = 'block';
    showToast('📡 Live status updated', 'success');
  }, 1000);
}

function trackTrain(num) {
  switchTrainTab('live', null);
  const inp = document.getElementById('live-train-num');
  if (inp) inp.value = num;
  showLiveStatus();
}

/* ── Open seat map for a train ── */
function openSeatMap(trainIdx) {
  switchTrainTab('seats', null);
  selectedSeats = [];
  updateSeatSummary();
  showToast('💺 Select your preferred seats', 'info');
}

/* ── Seat map init ── */
function initSeatMap() {
  const grid = document.getElementById('train-seat-grid');
  if (!grid) return;
  const BOOKED  = new Set([3,7,12,18,22,29,35,41]);
  const TATKAL  = new Set([5,6,11,32,33]);
  const seats   = Array.from({ length: 48 }, (_, i) => i + 1);
  grid.innerHTML = seats.map(n => {
    const type = BOOKED.has(n) ? 'booked' : TATKAL.has(n) ? 'tatkal' : 'avail';
    return `<div class="seat ${type}" data-seat="${n}" onclick="toggleSeat(this,${n})">${n}</div>`;
  }).join('');
}

function toggleSeat(el, num) {
  if (el.classList.contains('booked')) return;
  if (el.classList.contains('selected')) {
    el.classList.remove('selected');
    el.classList.add(el.dataset.orig || 'avail');
    selectedSeats = selectedSeats.filter(s => s !== num);
  } else {
    el.dataset.orig = el.classList.contains('tatkal') ? 'tatkal' : 'avail';
    el.classList.remove('avail', 'tatkal');
    el.classList.add('selected');
    selectedSeats.push(num);
  }
  updateSeatSummary();
}

function updateSeatSummary() {
  const summary = document.getElementById('seat-booking-summary');
  const display = document.getElementById('selected-seats-display');
  if (!summary || !display) return;
  if (selectedSeats.length > 0) {
    summary.style.display = 'block';
    display.innerHTML = selectedSeats
      .map(s => `<span class="badge badge-cyan" style="margin:3px">Seat ${s}</span>`)
      .join('');
  } else {
    summary.style.display = 'none';
  }
}

function bookSelectedSeats() {
  if (selectedSeats.length === 0) { showToast('⚠ Select at least one seat', 'error'); return; }
  showToast(`✅ ${selectedSeats.length} seat(s) selected. Proceeding to payment…`, 'success');
  setTimeout(() => goTo('payment'), 800);
}
