/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Admin Module
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

let adminInit = false;

function initAdmin() {
  if (adminInit) return;
  adminInit = true;
  renderAdminCharts();
  renderAdminTable();
}

function renderAdminCharts() {
  const cfg = {
    plugins: { legend: { labels: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } } } },
    scales: {
      x: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.04)' } }
    }
  };

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  // Revenue trend
  const revEl = document.getElementById('revenue-chart');
  if (revEl) {
    new Chart(revEl, {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Revenue (₹ Lakhs)',
          data: [8.2,9.5,7.8,12.4,10.1,13.8,11.2,15.6,14.3,16.1,18.2,12.8],
          borderColor: 'var(--cyan)',
          fill: true,
          backgroundColor: 'rgba(0,245,255,0.06)',
          tension: 0.4,
          borderWidth: 2
        }]
      },
      options: cfg
    });
  }

  // Bookings by category
  const catEl = document.getElementById('category-chart');
  if (catEl) {
    new Chart(catEl, {
      type: 'doughnut',
      data: {
        labels: ['Flights','Trains','Tours','Hotels'],
        datasets: [{
          data: [42,28,18,12],
          backgroundColor: [
            'rgba(0,245,255,0.7)',
            'rgba(191,0,255,0.7)',
            'rgba(0,255,136,0.7)',
            'rgba(255,107,0,0.7)'
          ],
          borderWidth: 0
        }]
      },
      options: {
        plugins: { legend: { labels: { color: 'rgba(255,255,255,0.5)' }, position: 'bottom' } },
        cutout: '60%'
      }
    });
  }

  // DAU chart
  const dauEl = document.getElementById('dau-chart');
  if (dauEl) {
    new Chart(dauEl, {
      type: 'bar',
      data: {
        labels: Array.from({ length: 30 }, (_, i) => i + 1),
        datasets: [{
          label: 'DAU',
          data: Array.from({ length: 30 }, () => Math.floor(800 + Math.random() * 600)),
          backgroundColor: 'rgba(0,245,255,0.2)',
          borderColor: 'var(--cyan)',
          borderWidth: 1,
          borderRadius: 3
        }]
      },
      options: { ...cfg, plugins: { legend: { display: false } } }
    });
  }
}

const ADMIN_TRANSACTIONS = [
  { id:'TG8421', user:'Rahul K.',  route:'DEL→BOM',          amount:'₹5,985',  type:'Flight', status:'success' },
  { id:'TG8420', user:'Priya M.',  route:'NDLS→CSTM (12951)', amount:'₹1,391',  type:'Train',  status:'success' },
  { id:'TG8419', user:'Aarav S.',  route:'Goa 5N Package',    amount:'₹14,200', type:'Tour',   status:'success' },
  { id:'TG8418', user:'Sneha R.',  route:'BOM→DXB',           amount:'₹18,600', type:'Flight', status:'refunded'},
  { id:'TG8417', user:'Kiran P.',  route:'HYD→CCU',           amount:'₹3,800',  type:'Flight', status:'fraud'   },
  { id:'TG8416', user:'Deepak V.', route:'Manali 7N Package',  amount:'₹18,900', type:'Tour',   status:'success' },
  { id:'TG8415', user:'Ananya T.', route:'CCU→DEL',           amount:'₹4,200',  type:'Flight', status:'success' },
];

function renderAdminTable() {
  const tbody = document.getElementById('admin-table-body');
  if (!tbody) return;
  tbody.innerHTML = ADMIN_TRANSACTIONS.map(t => `
    <tr>
      <td><span style="font-family:var(--font-mono);color:var(--cyan)">${t.id}</span></td>
      <td>${t.user}</td>
      <td>${t.route}</td>
      <td style="font-weight:700">${t.amount}</td>
      <td><span class="badge ${t.type==='Flight'?'badge-cyan':t.type==='Train'?'badge-purple':'badge-orange'}">${t.type}</span></td>
      <td><span class="badge ${t.status==='success'?'badge-green':t.status==='refunded'?'badge-orange':'badge-pink'}">${t.status}</span></td>
    </tr>
  `).join('');
}
