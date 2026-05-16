/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Analytics Module
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

window.analyticsInit    = false;
window.realtimeInterval = null;

function initAnalytics() {
  if (window.analyticsInit) return;
  window.analyticsInit = true;
  renderAnalyticsCharts();
  renderHeatmap();
  renderTopRoutes();
  startRealtimeFeed();
}

function refreshAnalytics() {
  showToast('🔄 Analytics data refreshed', 'info');
}

/* ── Chart configs ── */
const _aCfg = {
  plugins: { legend: { labels: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } } } },
  scales: {
    x: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.04)' } },
    y: { ticks: { color: 'rgba(255,255,255,0.4)' }, grid: { color: 'rgba(255,255,255,0.04)' } }
  }
};

function renderAnalyticsCharts() {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  // Main dual-axis chart
  const mainEl = document.getElementById('analytics-main-chart');
  if (mainEl) {
    new Chart(mainEl, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Revenue (₹L)',
            data: [8.2,9.5,7.8,12.4,10.1,13.8,11.2,15.6,14.3,16.1,18.2,12.8],
            borderColor: 'var(--cyan)',
            fill: true,
            backgroundColor: 'rgba(0,245,255,0.06)',
            tension: 0.4,
            borderWidth: 2,
            yAxisID: 'y'
          },
          {
            label: 'Bookings',
            data: [520,680,490,920,710,1050,840,1340,1120,1420,1600,980],
            borderColor: 'var(--green)',
            fill: true,
            backgroundColor: 'rgba(0,255,136,0.04)',
            tension: 0.4,
            borderWidth: 2,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        ..._aCfg,
        scales: {
          ..._aCfg.scales,
          y1: {
            position: 'right',
            ticks: { color: 'rgba(255,255,255,0.4)' },
            grid:  { display: false }
          }
        }
      }
    });
  }

  // Platform split doughnut
  const platEl = document.getElementById('analytics-platform-chart');
  if (platEl) {
    new Chart(platEl, {
      type: 'doughnut',
      data: {
        labels: ['Mobile App','Web','API Partners'],
        datasets: [{
          data: [58,35,7],
          backgroundColor: ['rgba(0,245,255,0.7)','rgba(191,0,255,0.7)','rgba(0,255,136,0.7)'],
          borderWidth: 0
        }]
      },
      options: {
        plugins: { legend: { labels: { color: 'rgba(255,255,255,0.5)' }, position: 'bottom' } },
        cutout: '65%'
      }
    });
  }

  // Conversion funnel (horizontal bar)
  const funnelEl = document.getElementById('analytics-funnel-chart');
  if (funnelEl) {
    new Chart(funnelEl, {
      type: 'bar',
      data: {
        labels: ['Visited','Searched','Selected','Payment','Booked'],
        datasets: [{
          data: [32140, 18600, 9200, 4800, 3980],
          backgroundColor: [
            'rgba(0,245,255,0.5)','rgba(0,245,255,0.42)','rgba(0,245,255,0.32)',
            'rgba(0,245,255,0.22)','rgba(0,245,255,0.75)'
          ],
          borderRadius: 4
        }]
      },
      options: { ..._aCfg, indexAxis: 'y', plugins: { legend: { display: false } } }
    });
  }

  // Demographics grouped bar
  const demoEl = document.getElementById('analytics-demo-chart');
  if (demoEl) {
    new Chart(demoEl, {
      type: 'bar',
      data: {
        labels: ['18–24','25–34','35–44','45–54','55+'],
        datasets: [
          { label: 'Male',   data: [2800,5200,3400,1800,600], backgroundColor: 'rgba(0,128,255,0.55)', borderRadius: 4 },
          { label: 'Female', data: [2200,4800,2900,1400,400], backgroundColor: 'rgba(255,0,128,0.55)', borderRadius: 4 }
        ]
      },
      options: _aCfg
    });
  }

  // Device doughnut
  const devEl = document.getElementById('analytics-device-chart');
  if (devEl) {
    new Chart(devEl, {
      type: 'doughnut',
      data: {
        labels: ['Android','iOS','Desktop','Tablet'],
        datasets: [{
          data: [44,26,22,8],
          backgroundColor: [
            'rgba(0,255,136,0.7)',
            'rgba(0,245,255,0.7)',
            'rgba(191,0,255,0.7)',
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
}

/* ── Heatmap ── */
function renderHeatmap() {
  const container = document.getElementById('heatmap-container');
  if (!container) return;
  container.innerHTML = Array.from({ length: 52 }, (_, i) => {
    const level = Math.floor(Math.random() * 5);
    const val   = [0,80,240,520,980][level];
    return `<div class="heatmap-cell heat-${level}" title="Week ${i+1}: ${val} bookings" style="min-width:10px;height:10px"></div>`;
  }).join('');
}

/* ── Top routes bar chart ── */
function renderTopRoutes() {
  const el = document.getElementById('top-routes-list');
  if (!el) return;
  const routes = [
    { from:'DEL', to:'BOM', rev:'₹18.2L', pct:82 },
    { from:'BOM', to:'DXB', rev:'₹14.6L', pct:66 },
    { from:'NDLS',to:'CSTM',rev:'₹12.4L', pct:56 },
    { from:'BLR', to:'DEL', rev:'₹10.8L', pct:49 },
    { from:'CCU', to:'DEL', rev:'₹9.2L',  pct:42 },
    { from:'HYD', to:'BOM', rev:'₹7.8L',  pct:35 },
    { from:'MAA', to:'BLR', rev:'₹6.4L',  pct:29 },
    { from:'GOI', to:'DEL', rev:'₹5.2L',  pct:24 },
    { from:'AMD', to:'BOM', rev:'₹4.8L',  pct:22 },
    { from:'PNQ', to:'HYD', rev:'₹3.6L',  pct:16 },
  ];
  el.innerHTML = routes.map(r => `
    <div style="display:flex;align-items:center;gap:10px">
      <span style="font-family:var(--font-mono);font-size:12px;width:80px;flex-shrink:0;color:rgba(255,255,255,0.7)">${r.from} → ${r.to}</span>
      <div style="flex:1;height:6px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden">
        <div style="height:100%;width:${r.pct}%;background:linear-gradient(90deg,var(--cyan),var(--blue));border-radius:3px"></div>
      </div>
      <span style="font-size:12px;color:var(--cyan);font-family:var(--font-mono);width:56px;text-align:right">${r.rev}</span>
    </div>
  `).join('');
}

/* ── Real-time booking feed ── */
const _RT_ROUTES = ['DEL→BOM','BOM→DXB','CCU→DEL','BLR→MAA','HYD→BOM','NDLS→CSTM','DEL→GOI','BOM→SIN'];
const _RT_NAMES  = ['Rahul K.','Priya M.','Aarav S.','Sneha R.','Kiran P.','Deepak V.','Ananya T.','Rohan B.','Meera S.','Vishal N.'];
const _RT_TYPES  = ['Flight','Train','Tour'];

function startRealtimeFeed() {
  const tbody = document.getElementById('realtime-table');
  if (!tbody) return;

  function addRow() {
    const now    = new Date();
    const time   = now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
    const name   = _RT_NAMES[Math.floor(Math.random() * _RT_NAMES.length)];
    const route  = _RT_ROUTES[Math.floor(Math.random() * _RT_ROUTES.length)];
    const type   = _RT_TYPES[Math.floor(Math.random() * _RT_TYPES.length)];
    const amount = '₹' + (Math.floor(Math.random() * 20 + 2) * 1000).toLocaleString();

    const tr = document.createElement('tr');
    tr.style.animation = 'fadeInUp 0.3s ease';
    tr.innerHTML = `
      <td style="font-family:var(--font-mono);font-size:11px">${time}</td>
      <td>${name}</td>
      <td>${route}</td>
      <td><span class="badge ${type==='Flight'?'badge-cyan':type==='Train'?'badge-purple':'badge-orange'}">${type}</span></td>
      <td style="font-weight:700;color:var(--cyan)">${amount}</td>
      <td><span class="badge badge-green">Success</span></td>
    `;
    tbody.insertBefore(tr, tbody.firstChild);
    if (tbody.children.length > 8) tbody.removeChild(tbody.lastChild);
  }

  // Populate initial rows
  for (let i = 0; i < 4; i++) addRow();

  window.realtimeInterval = setInterval(addRow, 3500);
}
