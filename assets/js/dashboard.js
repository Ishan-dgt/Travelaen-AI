/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Dashboard Module
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

let dashboardInit = false;

function initDashboard() {
  if (dashboardInit) return;
  dashboardInit = true;
  renderDashCharts();
  renderBookingsList();
  switchDash('overview', null);
}

/* ── Panel switcher ── */
function switchDash(panel, el) {
  ['overview','bookings','wallet','profile'].forEach(p => {
    const el2 = document.getElementById('dash-' + p);
    if (el2) el2.style.display = (p === panel) ? 'block' : 'none';
  });
  document.querySelectorAll('.sidebar-link').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
}

/* ── Dashboard charts ── */
function renderDashCharts() {
  const cfg = {
    plugins: { legend: { labels: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } } } },
    scales: {
      x: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.04)' } }
    }
  };

  // Spend bar chart
  const spendEl = document.getElementById('spend-chart');
  if (spendEl) {
    new Chart(spendEl, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Spend (₹)',
          data: [4200, 8500, 3200, 12800, 2800, 4700],
          backgroundColor: 'rgba(0,245,255,0.3)',
          borderColor: 'var(--cyan)',
          borderWidth: 2,
          borderRadius: 6
        }]
      },
      options: { ...cfg, plugins: { legend: { display: false } } }
    });
  }

  // Booking mix doughnut
  const mixEl = document.getElementById('mix-chart');
  if (mixEl) {
    new Chart(mixEl, {
      type: 'doughnut',
      data: {
        labels: ['Flights','Trains','Tours'],
        datasets: [{
          data: [6, 4, 2],
          backgroundColor: [
            'rgba(0,245,255,0.7)',
            'rgba(191,0,255,0.7)',
            'rgba(0,255,136,0.7)'
          ],
          borderWidth: 0
        }]
      },
      options: {
        plugins: { legend: { labels: { color: 'rgba(255,255,255,0.5)' }, position: 'bottom' } },
        cutout: '65%'
      }
    });
  }

  // Points line chart
  const pointsEl = document.getElementById('points-chart');
  if (pointsEl) {
    new Chart(pointsEl, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [
          {
            label: 'Earned',
            data: [320, 580, 210, 840, 120, 640],
            borderColor: 'var(--cyan)',
            fill: true,
            backgroundColor: 'rgba(0,245,255,0.06)',
            tension: 0.4
          },
          {
            label: 'Redeemed',
            data: [0, 200, 0, 300, 0, 0],
            borderColor: 'var(--purple)',
            fill: true,
            backgroundColor: 'rgba(191,0,255,0.06)',
            tension: 0.4
          }
        ]
      },
      options: cfg
    });
  }
}

/* ── Bookings list ── */
const BOOKINGS_DATA = [
  { route:'DEL → BOM',                type:'Flight', date:'Jun 15, 2025', amount:'₹5,985',  status:'Confirmed', badge:'badge-green' },
  { route:'NDLS → CSTM (12951)',       type:'Train',  date:'Jul 02, 2025', amount:'₹1,391',  status:'Confirmed', badge:'badge-green' },
  { route:'Goa 5N/6D Package',         type:'Tour',   date:'Aug 12, 2025', amount:'₹14,200', status:'Pending',   badge:'badge-orange'},
  { route:'BOM → DXB',                 type:'Flight', date:'Mar 10, 2025', amount:'₹18,600', status:'Completed', badge:'badge-cyan'  },
  { route:'Kerala Honeymoon Package',  type:'Tour',   date:'Feb 14, 2025', amount:'₹22,000', status:'Completed', badge:'badge-cyan'  },
];

function renderBookingsList() {
  const bl = document.getElementById('bookings-list');
  if (!bl) return;
  bl.innerHTML = BOOKINGS_DATA.map(b => `
    <div class="card" style="padding:16px;display:grid;grid-template-columns:1fr auto auto auto;gap:16px;align-items:center">
      <div>
        <div style="font-weight:700">${b.route}</div>
        <div style="font-size:12px;color:var(--text-muted)">${b.type} · ${b.date}</div>
      </div>
      <div style="font-weight:700;color:var(--cyan)">${b.amount}</div>
      <span class="badge ${b.badge}">${b.status}</span>
      <button class="btn-sm btn-ghost" onclick="showToast('📋 Opening booking details…','info')">View →</button>
    </div>
  `).join('');
}
