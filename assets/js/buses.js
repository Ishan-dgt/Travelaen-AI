/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Buses & Tours Module
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

const TOUR_PACKAGES = [
  {
    emoji:'🌊', title:'Goa Beach Holiday',       days:5, nights:4, people:'2–10', price:12500, type:'luxury',
    highlights:['3-star beach resort','Daily breakfast included','Dudhsagar Falls excursion','Water sports package']
  },
  {
    emoji:'🏔️', title:'Manali Winter Wonderland', days:7, nights:6, people:'2–15', price:18900, type:'adventure',
    highlights:['Snow-view hotel stay','Rohtang Pass jeep safari','Snowmobile & skiing','Bonfire evenings included']
  },
  {
    emoji:'🛕', title:'Char Dham Yatra',           days:12, nights:11, people:'1–50', price:28500, type:'pilgrimage',
    highlights:['All 4 dhams covered','AC sleeper bus throughout','Priest puja services','Helicopter option available']
  },
  {
    emoji:'💑', title:'Kerala Honeymoon Escape',   days:6, nights:5, people:'2', price:22000, type:'honeymoon',
    highlights:['Houseboat overnight stay','Munnar tea garden tour','Ayurvedic couple spa','Candlelight beach dinner']
  },
  {
    emoji:'🏛️', title:'Golden Triangle Tour',      days:6, nights:5, people:'1–20', price:14500, type:'group',
    highlights:['Delhi, Agra & Jaipur','Taj Mahal sunrise visit','AC coach throughout','Expert English guide']
  },
  {
    emoji:'🌴', title:'Andaman Adventure Package', days:8, nights:7, people:'2–8', price:35000, type:'luxury',
    highlights:['Radhanagar Beach stay','Certified scuba diving','Submarine sea walk','Seaplane experience']
  },
];

const ITINERARIES = {
  0: {
    name:'Goa Beach Holiday', emoji:'🌊',
    days:[
      { title:'Arrival & Beach Check-in',      desc:'Transfer from Goa Airport to resort. Freshen up and head to Baga Beach for a stunning sunset with fresh seafood and cocktails.' },
      { title:'North Goa Exploration',         desc:'Anjuna Flea Market, Chapora Fort (Dil Chahta Hai viewpoint), Vagator cliffs. Evening cashew feni tasting at a local distillery.' },
      { title:'Water Sports Extravaganza',     desc:'Parasailing, jet-ski, banana boat at Calangute. Lunch at Fisherman\'s Wharf. Saturday Night Market (or Anjuna market) in the evening.' },
      { title:'Dudhsagar Falls Day Trip',      desc:'Full-day jeep safari through Bhagwan Mahavir Wildlife Sanctuary to India\'s 5th tallest waterfall. Natural pool swimming in the falls.' },
      { title:'South Goa & Spa Farewell',      desc:'Old Goa churches (UNESCO), Colva Beach, 60-min Ayurvedic spa session. Grand farewell dinner at a rooftop fine-dine restaurant.' },
    ]
  },
  1: {
    name:'Manali Winter Wonderland', emoji:'🏔️',
    days:[
      { title:'Delhi → Overnight Bus to Manali', desc:'Board overnight Volvo AC bus from ISBT Kashmere Gate at 17:00. Scenic drive through the Himalayan foothills.' },
      { title:'Arrive Manali — Explore',         desc:'Check-in at snow-view hotel. Stroll Mall Road & Tibetan Market. Hadimba Devi Temple visit. Bonfire and welcome dinner.' },
      { title:'Rohtang Pass (13,054 ft)',         desc:'4×4 jeep convoy to Rohtang Pass. Activities: sledging, snow bikes, snowmobile. Breathtaking 360° Himalayan panorama.' },
      { title:'Solang Valley — Skiing & Cable Car',desc:'Professional skiing lessons at Solang. Cable car to summit viewpoint. Paragliding option (weather permitting). Hot momos evening.' },
      { title:'Local Culture & Nature',           desc:'Naggar Castle (Roerich Art Gallery), Old Manali Village walk, Van Vihar National Park. Riverside café for apple pie and chai.' },
      { title:'Kullu White-Water Rafting',        desc:'Grade 3–4 rapids rafting on River Beas at Kullu. Kullu Shawl factory visit. Apple orchard picnic. Return to Manali.' },
      { title:'Departure',                        desc:'Morning at leisure. Check-out and board overnight Volvo back to Delhi. Arrive Delhi next morning.' },
    ]
  },
  2: {
    name:'Char Dham Yatra', emoji:'🛕',
    days:[
      { title:'Haridwar — Yatra Begins',          desc:'Assemble at Haridwar. Registration and welcome briefing. Darshan at Har Ki Pauri Ghat. Ganga Aarti at dusk — a spiritual highlight.' },
      { title:'Haridwar → Yamunotri',             desc:'Drive to Janki Chatti (6 hrs). Trek 6 km to Yamunotri (first dham). Dip in Surya Kund hot spring. Cook rice in the kund tradition.' },
      { title:'Yamunotri → Gangotri',             desc:'Drive via Uttarkashi (7 hrs). Gangotri — origin of the sacred Ganga. Evening prayers at the temple overlooking the rushing Bhagirathi.' },
      { title:'Gangotri → Kedarnath Base',        desc:'Drive to Gaurikund (8 hrs). Night halt. Prepare for the Kedarnath ascent.' },
      { title:'Kedarnath Darshan (3,583 m)',       desc:'Trek 18 km or helicopter to Kedarnath. Lord Shiva\'s Jyotirlinga at the foot of Kedardome peak. Divinity at its most primal.' },
      { title:'Kedarnath — Rest & Puja',          desc:'Early morning VIP abhishek puja. Rest and acclimatize. Visit Bhairavnath Temple. Evening aarti beside the Mandakini River.' },
      { title:'Kedarnath → Badrinath',            desc:'Descend and drive via Joshimath (6 hrs). Adi Shankaracharya\'s samadhi site. Check-in near Badrinath temple.' },
      { title:'Badrinath Darshan',                desc:'Pre-dawn puja and darshan. Tapt Kund (hot spring) dip. Mana Village — India\'s last village before Tibet. Saraswati river origin.' },
      { title:'Badrinath → Rishikesh',            desc:'Long drive back to Rishikesh (8 hrs). Laxman Jhula, Ram Jhula. Optional white-water rafting. Evening Triveni Ghat aarti.' },
      { title:'Rishikesh — Yoga & Wellness',      desc:'Sunrise yoga with a certified instructor. Explore the ashrams. Ayurvedic massage. Free time for shopping and reflection.' },
      { title:'Rishikesh → Haridwar — Farewell',  desc:'Transfer to Haridwar. Final Ganga Aarti. Prasad distribution. Farewell dinner. Depart with divine blessings. Jai Bholenath! 🙏' },
    ]
  }
};

const BUS_OPERATORS = [
  { op:'Pavan Travels',  type:'AC Sleeper',      dep:'09:00', arr:'18:30', dur:'9h 30m', price:650,  seats:22 },
  { op:'Neeta Tours',    type:'AC Semi-Sleeper',  dep:'12:00', arr:'21:30', dur:'9h 30m', price:450,  seats:15 },
  { op:'SRS Travels',    type:'Non-AC Sleeper',   dep:'22:00', arr:'07:30+1',dur:'9h 30m',price:350, seats:38 },
  { op:'Orange Travels', type:'AC Luxury Sleeper',dep:'23:00', arr:'08:00+1',dur:'9h',   price:850,  seats:9  },
];

let busesInit   = false;
let busSeatSet  = new Set();

function initBuses() {
  if (busesInit) { return; }
  busesInit = true;
  renderTourPackages(TOUR_PACKAGES);
  initBusSeatMap();
}

/* ── Render tour packages ── */
function renderTourPackages(pkgs) {
  const grid = document.getElementById('tour-packages-grid');
  if (!grid) return;

  grid.innerHTML = pkgs.map((p, i) => `
    <div class="package-card anim-up" style="animation-delay:${i * 0.08}s">
      <div class="package-img">${p.emoji}</div>
      <div class="package-body">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
          <div class="package-title" style="flex:1">${p.title}</div>
          <button style="background:none;border:none;color:var(--text-muted);font-size:18px;cursor:pointer;padding:0 0 0 8px"
            onclick="addToWishlist('${p.emoji}','${p.title}','₹${p.price.toLocaleString()}')">♡</button>
        </div>
        <div class="package-meta" style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px">
          <span class="package-meta-item">📅 ${p.days}D/${p.nights}N</span>
          <span class="package-meta-item">👥 ${p.people} pax</span>
          <span class="badge badge-${p.type==='luxury'?'pink':p.type==='adventure'?'green':p.type==='pilgrimage'?'orange':'cyan'}">${p.type}</span>
        </div>
        <div class="package-highlights" style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px">
          ${p.highlights.map(h => `<div class="highlight-item">${h}</div>`).join('')}
        </div>
        <div class="package-footer" style="display:flex;align-items:center;justify-content:space-between">
          <div>
            <div class="package-price-label">Per person from</div>
            <div class="package-price">₹${p.price.toLocaleString()}</div>
          </div>
          <div style="display:flex;gap:8px">
            ${i < 3
              ? `<button class="btn-sm btn-ghost" onclick="showItinerary(${i})">📋 Itinerary</button>`
              : ''}
            <button class="btn-sm btn-cyan" onclick="bookPackage(${i})">Book Now →</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.anim-up').forEach(el => {
    if (typeof animObserver !== 'undefined') animObserver.observe(el);
  });
}

/* ── Filter tours ── */
function filterTours(type) {
  const filtered = (type === 'all')
    ? TOUR_PACKAGES
    : TOUR_PACKAGES.filter(p => p.type === type);
  renderTourPackages(filtered.length ? filtered : TOUR_PACKAGES);
  showToast(`🔍 Showing ${type} packages`, 'info');
}

/* ── Book a package ── */
function bookPackage(i) {
  showToast(`🌴 Booking: ${TOUR_PACKAGES[i].title}`, 'info');
  setTimeout(() => switchBusTab('seats', null), 600);
}

/* ── Tab switching ── */
function switchBusTab(tab, el) {
  ['packages','bus','seats'].forEach(t => {
    const el2 = document.getElementById('bus-tab-' + t);
    if (el2) el2.style.display = (t === tab) ? 'block' : 'none';
  });
  document.querySelectorAll('#page-buses .tab-btn').forEach(b => b.classList.remove('active'));
  if (el) {
    el.classList.add('active');
  } else {
    const idx = ['packages','bus','seats'].indexOf(tab);
    const btns = document.querySelectorAll('#page-buses .tab-btn');
    if (btns[idx]) btns[idx].classList.add('active');
  }
}

/* ── Bus search ── */
function searchBuses() {
  const res = document.getElementById('bus-results');
  if (!res) return;
  res.innerHTML = `<div style="display:flex;justify-content:center;padding:32px"><div class="loader"></div></div>`;
  setTimeout(() => {
    res.innerHTML = BUS_OPERATORS.map(b => `
      <div class="card" style="padding:20px;margin-bottom:12px;display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:16px;align-items:center">
        <div>
          <div style="font-weight:700">${b.op}</div>
          <span class="badge badge-cyan" style="margin-top:4px">${b.type}</span>
        </div>
        <div>
          <div style="font-size:20px;font-weight:700">${b.dep} → ${b.arr}</div>
          <div style="font-size:12px;color:var(--text-muted)">${b.dur} journey</div>
        </div>
        <div style="color:var(--green);font-size:13px">🪑 ${b.seats} seats left</div>
        <div style="text-align:right">
          <div style="font-size:22px;font-weight:800;color:var(--cyan)">₹${b.price}</div>
          <button class="btn-sm btn-cyan" style="margin-top:8px"
            onclick="switchBusTab('seats',null);showToast('💺 Select your seats','info')">Select Seats →</button>
        </div>
      </div>
    `).join('');
    showToast(`🚌 ${BUS_OPERATORS.length} buses found`, 'info');
  }, 900);
}

/* ── Bus seat map ── */
function initBusSeatMap() {
  const grid = document.getElementById('bus-seat-grid');
  if (!grid) return;
  const BOOKED  = new Set([3, 7, 12, 18, 25]);
  const LADIES  = new Set([2, 4]);
  const rows = [
    [1,2,null,3,4],[5,6,null,7,8],[9,10,null,11,12],[13,14,null,15,16],
    [17,18,null,19,20],[21,22,null,23,24],[25,26,null,27,28],[29,30,null,31,32]
  ];
  grid.innerHTML = rows.map(row => `
    <div class="bus-row">
      ${row.map(s => {
        if (s === null) return `<div class="bus-aisle"></div>`;
        const type = BOOKED.has(s) ? 'booked' : LADIES.has(s) ? 'ladies' : 'avail';
        const click = BOOKED.has(s) ? '' : `onclick="toggleBusSeat(this,${s})"`;
        return `<div class="bus-seat ${type}" ${click}>${s}</div>`;
      }).join('')}
    </div>
  `).join('');
}

function toggleBusSeat(el, num) {
  if (el.classList.contains('selected')) {
    el.classList.remove('selected');
    el.classList.add(el.dataset.orig || 'avail');
    busSeatSet.delete(num);
  } else {
    el.dataset.orig = el.classList.contains('ladies') ? 'ladies' : 'avail';
    el.classList.remove('avail','ladies');
    el.classList.add('selected');
    busSeatSet.add(num);
  }
  const seatLabel = document.getElementById('bus-selected-seats');
  const totalEl   = document.getElementById('bus-total-fare');
  if (seatLabel) seatLabel.textContent = busSeatSet.size
    ? 'Seats: ' + [...busSeatSet].join(', ')
    : 'No seats selected yet';
  if (totalEl) totalEl.textContent = '₹' + (busSeatSet.size * 650).toLocaleString();
}

/* ── Itinerary modal ── */
function showItinerary(pkgIdx) {
  const it = ITINERARIES[pkgIdx];
  if (!it) { showToast('Itinerary coming soon!', 'info'); return; }

  const content = document.getElementById('itinerary-content');
  if (!content) return;

  content.innerHTML = `
    <div style="font-size:40px;text-align:center;margin-bottom:12px">${it.emoji}</div>
    <div style="font-family:var(--font-display);font-size:22px;font-weight:800;text-align:center;margin-bottom:6px">${it.name}</div>
    <div style="text-align:center;font-size:13px;color:var(--text-muted);margin-bottom:24px">Day-by-Day Itinerary</div>
    <div class="itinerary-timeline">
      ${it.days.map((d, i) => `
        <div class="itinerary-day">
          <div class="itinerary-day-num">D${i+1}</div>
          <div class="itinerary-day-content">
            <div class="itinerary-day-title">${d.title}</div>
            <div class="itinerary-day-desc">${d.desc}</div>
          </div>
        </div>
      `).join('')}
    </div>
    <button class="btn-primary" style="width:100%;margin-top:20px"
      onclick="closeModal('itinerary-modal');goTo('payment')">Book This Package →</button>
  `;
  document.getElementById('itinerary-modal').classList.add('open');
}
