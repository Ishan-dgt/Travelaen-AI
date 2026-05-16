/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Claude-Powered AI Chatbot
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

const SYSTEM_PROMPT = `You are TravelGen AI, an expert travel assistant for the TravelGen AI booking platform — India's most advanced AI-powered travel system.

You specialise in:
- Flight searches, fare predictions, seat classes, airline comparisons
- Indian Railways bookings (PNR status, live tracking, Tatkal quota, classes: SL/3A/2A/1A/CC/EC)
- Bus tours and holiday packages across India
- International travel: visas, best seasons, itinerary planning
- Budget optimisation, hotel picks, hidden gems
- Weather, packing tips, travel insurance advice

Response rules:
- Keep replies concise (3–6 lines) unless asked for a full itinerary
- Use ₹ for Indian rupees; include realistic price ranges
- Be India-travel literate (mention IRCTC, Tatkal, Rajdhani, Shatabdi where relevant)
- Use light emoji — one or two per response, not every line
- If asked to book, guide users to use the website's relevant section
- Always be helpful, specific, and friendly`;

let chatHistory = [];

/* ── Chat window open/close ── */
function openChat() {
  document.getElementById('chat-window').classList.add('open');
  document.getElementById('chat-btn').classList.add('hidden');
  setTimeout(() => document.getElementById('chat-input').focus(), 350);
}

function closeChat() {
  document.getElementById('chat-window').classList.remove('open');
  document.getElementById('chat-btn').classList.remove('hidden');
}

/* ── Send button state ── */
function updateSendBtn() {
  const val = document.getElementById('chat-input').value.trim();
  document.getElementById('chat-send-btn').className = 'chat-send ' + (val ? 'active' : 'inactive');
}

/* ── Quick prompt buttons ── */
function sendQuick(text) {
  const qp = document.getElementById('quick-prompts');
  if (qp) qp.style.display = 'none';
  appendMsg('user', text);
  callClaudeAPI(text);
}

/* ── Send message ── */
function sendMessage() {
  const inp  = document.getElementById('chat-input');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  updateSendBtn();
  const qp = document.getElementById('quick-prompts');
  if (qp) qp.style.display = 'none';
  appendMsg('user', text);
  callClaudeAPI(text);
}

/* ── Append message bubble ── */
function appendMsg(role, text) {
  const box = document.getElementById('chat-messages');
  const row = document.createElement('div');
  row.className = 'msg-row ' + (role === 'user' ? 'user' : '');
  row.innerHTML = `
    <div class="msg-icon ${role}">${role === 'ai' ? '✦' : '👤'}</div>
    <div class="msg-bubble ${role}">${escHtml(text)}</div>
  `;
  box.appendChild(row);
  box.scrollTop = box.scrollHeight;
}

function escHtml(str) {
  return str
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/\n/g,'<br>');
}

/* ── Typing indicator ── */
function showTyping() {
  const box = document.getElementById('chat-messages');
  const row = document.createElement('div');
  row.className = 'msg-row';
  row.id = 'typing-row';
  row.innerHTML = `
    <div class="msg-icon ai">✦</div>
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  box.appendChild(row);
  box.scrollTop = box.scrollHeight;
}

function removeTyping() {
  const row = document.getElementById('typing-row');
  if (row) row.remove();
}

/* ── Claude API call ── */
async function callClaudeAPI(userMessage) {
  chatHistory.push({ role: 'user', content: userMessage });
  showTyping();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: chatHistory
      })
    });

    const data = await response.json();
    removeTyping();

    let reply = '';
    if (data.content && data.content[0] && data.content[0].text) {
      reply = data.content[0].text;
    } else if (data.error) {
      reply = getMockReply(userMessage);
    } else {
      reply = getMockReply(userMessage);
    }

    chatHistory.push({ role: 'assistant', content: reply });
    appendMsg('ai', reply);

  } catch (err) {
    removeTyping();
    const fallback = getMockReply(userMessage);
    chatHistory.push({ role: 'assistant', content: fallback });
    appendMsg('ai', fallback);
  }
}

/* ── Offline / fallback replies ── */
function getMockReply(input) {
  const l = input.toLowerCase();

  if (l.includes('bali') || l.includes('indonesia'))
    return '🌴 Bali is a great choice!\n\nBest season: Apr–Oct (dry & sunny)\nTop zones: Seminyak (beach), Ubud (culture), Nusa Dua (luxury)\nFlights from India: ₹18,000–35,000 round trip\nVisa on arrival: Free for Indians (30 days)\n\nShall I check flight dates for you?';

  if (l.includes('europe') || l.includes('paris') || l.includes('london'))
    return '🗼 7-Day Europe Highlights:\nDay 1–2: Paris · Day 3: Amsterdam · Day 4–5: Berlin · Day 6: Prague · Day 7: Vienna\n\nEurail Pass: ~€300 | Budget: $2,200–3,800/person\nBest months: May–Sep (warm & festive)\n\nWant me to check flights from your city?';

  if (l.includes('rajdhani') || l.includes('mumbai') || (l.includes('delhi') && l.includes('train')))
    return '🚂 Delhi → Mumbai — Top Trains:\n\n12951 Mumbai Rajdhani: 16:35 → 08:15+1 (15h 40m)\nSleeper ₹580 | 3A ₹1,265 | 2A ₹1,840 | 1A ₹3,200\nRuns: Mon, Wed, Fri, Sun\n\nTatkal quota opens 1 day before departure at a premium.\nHead to our Trains section to check real-time availability!';

  if (l.includes('goa'))
    return '🌊 Goa in December = peak season!\n\nWeather: Perfect 25–30°C, no rain\nBudget trip: ₹8,000–12,000 (bus + hostel)\nMid-range: ₹15,000–25,000 (flight + hotel)\nNorth Goa: parties, beach shacks | South: peaceful luxury\n\nBook early — December fills up fast!';

  if (l.includes('japan') || l.includes('tokyo'))
    return '🗾 Japan Travel at a Glance:\n\n🌸 Spring (Mar–May): Cherry blossoms — peak season\n🍁 Autumn (Oct–Nov): Fall colours, fewer crowds\nBudget: ₹80,000–1,50,000 all-in\nJR Pass (7 days): ~₹22,000 — unlimited bullet trains\nVisa: Required for Indians (tourist, easy to get)';

  if (l.includes('manali') || l.includes('himachal'))
    return '🏔️ Manali is stunning in winter!\n\nRohtang Pass: snow activities, 4×4 jeep safari\nSolang Valley: skiing, paragliding, cable car\nFlights to Bhuntar (Kullu): ₹4,000–9,000 from Delhi\nOvernight Volvo from Delhi: ₹800–1,500\n\nCheck our adventure tour packages for 7D/6N deals starting ₹18,900!';

  if (l.includes('tatkal') || l.includes('irctc'))
    return '🚂 Tatkal Booking Tips:\n\nOpens: 1 day before departure (10:00 AM for AC, 11:00 AM for non-AC)\nPremium: 30% surcharge above base fare\nDocuments: Carry a valid ID — Aadhaar, PAN, or Passport\nBest strategy: Log in 5 min early, keep payment ready\n\nUse our Trains section to check Tatkal availability in real time!';

  if (l.includes('dubai') || l.includes('uae'))
    return '✈ Dubai from India:\n\nFlights: ₹10,000–25,000 round trip (IndiGo, Air India, Emirates)\nVisa: On arrival for Indians with strong travel history, or e-visa ₹6,500\nBest time: Nov–Mar (cool & pleasant)\nMust-do: Burj Khalifa, Desert Safari, Dubai Mall, Abra ride in Old Dubai';

  if (l.includes('budget') || l.includes('cheap') || l.includes('affordable'))
    return '💰 Budget Travel Tips from TravelGen AI:\n\nBook 6–8 weeks ahead for cheapest fares\nFly early morning or late night (30–40% cheaper)\nTatkal trains for last-minute travel\nOur AI price predictor shows the best booking window\n\nWhat destination are you planning for?';

  if (l.includes('hello') || l.includes('hi') || l.includes('hey'))
    return '✦ Hey there! I\'m TravelGen AI, your intelligent travel companion.\n\nI can help you:\n🗺️ Plan itineraries\n✈️ Find cheapest flights & trains\n🚌 Discover tour packages\n💰 Predict fare trends\n\nWhere would you like to travel?';

  return '✨ I\'d love to help you plan the perfect trip!\n\nTell me:\n• Where do you want to go?\n• Your travel dates?\n• Budget range?\n• Solo, couple, or group?\n\nI\'ll give you the best options from TravelGen AI\'s platform!';
}

/* ── FAQ ── */
const FAQS = [
  {
    q: 'How do I cancel my booking?',
    a: 'Go to Dashboard → My Bookings → select your booking → click Cancel. Refunds are processed within 5–7 business days based on the cancellation policy of your fare type.'
  },
  {
    q: 'Is my payment information secure?',
    a: 'Yes. TravelGen AI uses PCI-DSS Level 1 certified payment gateways with 256-bit SSL encryption. We never store your full card details on our servers.'
  },
  {
    q: 'How does the AI price predictor work?',
    a: 'Our ML models analyse 500M+ historical fare data points, current demand, seasonality, and airline pricing strategies to predict the optimal booking window — saving you up to 47%.'
  },
  {
    q: 'Can I book for multiple passengers?',
    a: 'Yes! You can book up to 9 passengers per transaction for flights and trains. For larger groups (10+), use our Group Booking feature or contact support.'
  },
  {
    q: 'What is Tatkal booking?',
    a: 'Tatkal quota opens 1 day before departure for trains. It carries a premium surcharge (30% above base fare) but guarantees a confirmed berth even when General quota is full.'
  },
  {
    q: 'How do I get my ticket after booking?',
    a: 'Your e-ticket is sent instantly to your registered email and WhatsApp. You can also download it from Dashboard → My Bookings at any time.'
  },
];

function initFAQ() {
  const container = document.getElementById('faq-container');
  if (!container || container.children.length > 0) return;
  container.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item">
      <div class="faq-question" onclick="toggleFAQ(${i})">
        <span>${f.q}</span>
        <span id="faq-icon-${i}">+</span>
      </div>
      <div class="faq-answer" id="faq-ans-${i}">${f.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(i) {
  const ans  = document.getElementById('faq-ans-' + i);
  const icon = document.getElementById('faq-icon-' + i);
  if (!ans || !icon) return;
  const open = ans.classList.toggle('open');
  icon.textContent = open ? '−' : '+';
}
