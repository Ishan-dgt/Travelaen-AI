# ✈ TravelGen AI

> **The world's first fully AI-powered travel booking platform** — built with pure HTML, CSS & JavaScript.

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Claude AI](https://img.shields.io/badge/Powered%20by-Claude%20AI-BF00FF)](https://anthropic.com)

---

## 🌟 Features

### ✈ Flight Booking
- AI-powered fare predictions with price calendar
- Multi-airline search (IndiGo, Air India, Vistara, SpiceJet)
- Smart filters: cheapest, fastest, early morning, night flights
- Boarding pass generator with QR code UI
- Real-time seat availability

### 🚂 IRCTC-Style Train Booking
- Full train search across Indian Railways
- PNR status checker
- Live train tracking with station timeline
- Interactive coach seat map (48 seats, Tatkal/booked states)
- Train classes: SL, 3A, 2A, 1A, CC, EC
- Dynamic fare calculator

### 🚌 Bus Tours & Holiday Packages
- 6 tour packages: Beach, Adventure, Pilgrimage, Honeymoon, Group
- Day-by-day itinerary viewer (Goa, Manali, Char Dham)
- Bus operator cards with seat selection diagram
- Wishlist system for saving packages

### 💳 Payment System
- Credit/Debit card with live card preview
- UPI (GPay, PhonePe, Paytm, BHIM)
- Net Banking (all major Indian banks)
- Wallets (Paytm, Amazon Pay, Mobikwik)
- GST invoice generation
- Booking summary with AI savings display

### 📊 Analytics Dashboard
- 6 KPI metric cards with animated progress bars
- Revenue & Bookings dual-axis chart
- Platform split, conversion funnel, demographics charts
- Booking activity heatmap (52 weeks)
- Top 10 routes by revenue
- Live real-time transaction feed (auto-refresh)
- AI insights panel (Claude-powered)

### 🤖 AI Assistant (Claude-powered)
- Floating chatbot powered by Claude API
- Smart travel recommendations
- Destination suggestions with budget advice
- India-specific travel knowledge (IRCTC, Tatkal, seasons)
- Fallback mock responses when API unavailable
- Keyboard shortcut: press `/` to open

### 🛡️ Admin Panel
- Revenue analytics with Chart.js
- Fraud alert system
- Real-time booking stream
- User & booking management tables

### 🎨 UI/UX
- Futuristic cyberpunk dark theme with cyan/purple palette
- 3D animated globe on homepage (Canvas API)
- Particle network with mouse interaction
- Glassmorphism cards with neon hover effects
- Dark/Light mode toggle
- Notification panel with badge counter
- Wishlist system
- Fare calendar modal
- Keyboard shortcuts (Esc, /)
- Scroll progress bar
- Animated stat counters
- Fully responsive (mobile, tablet, desktop)

---

## 🚀 Quick Start

### Option 1: Open directly in browser
```bash
git clone https://github.com/yourusername/travelgen-ai.git
cd travelgen-ai
# Open index.html in your browser
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Option 2: Local server (recommended)
```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .

# VS Code: Install "Live Server" extension and click "Go Live"
```
Then visit `http://localhost:8080`

---

## 🤖 Claude AI Setup

To activate the AI travel assistant chatbot:

1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Open `assets/js/chatbot.js`
3. The API call is already configured — the key is handled by the Anthropic proxy in Claude.ai artifacts. For standalone deployment, add your key:

```js
// In assets/js/chatbot.js, update the fetch headers:
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'YOUR_ANTHROPIC_API_KEY',   // Add this
  'anthropic-version': '2023-06-01'
}
```

> ⚠️ Never commit API keys to public repos. Use environment variables in production.

---

## 📁 Project Structure

```
travelgen-ai/
├── index.html              # Home page (3D globe, search widget, destinations)
├── flights.html            # Flight search & booking
├── trains.html             # IRCTC-style train booking + PNR + Live status
├── buses.html              # Tour packages & bus seat selection
├── payment.html            # Multi-method payment page
├── dashboard.html          # User dashboard with charts
├── admin.html              # Admin analytics panel
├── analytics.html          # Full analytics with heatmaps
├── contact.html            # Contact form & FAQ
│
├── assets/
│   ├── css/
│   │   ├── style.css       # Core styles, variables, components
│   │   ├── animations.css  # All animations, keyframes, transitions
│   │   └── pages.css       # Page-specific styles
│   │
│   ├── js/
│   │   ├── main.js         # Navigation, particles, core utilities
│   │   ├── globe.js        # 3D Canvas globe animation
│   │   ├── flights.js      # Flight search, booking, boarding pass
│   │   ├── trains.js       # Train search, PNR, live status, seat map
│   │   ├── buses.js        # Tour packages, bus seats, itinerary
│   │   ├── payment.js      # Payment methods, card formatting
│   │   ├── dashboard.js    # Dashboard charts, bookings list
│   │   ├── admin.js        # Admin charts, transaction table
│   │   ├── analytics.js    # Analytics charts, heatmap, realtime feed
│   │   └── chatbot.js      # Claude AI chatbot integration
│   │
│   └── img/                # Static images (add your own)
│
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| Charts | Chart.js 4.4.1 |
| Icons | Font Awesome 6.5 |
| Fonts | Google Fonts (Sora, DM Sans, Space Mono) |
| 3D/Animation | Canvas API (custom globe), CSS animations |
| AI | Anthropic Claude API (claude-sonnet-4) |
| Storage | localStorage (bookings, wishlist, preferences) |

---

## 📱 Responsive Breakpoints

| Device | Breakpoint |
|--------|-----------|
| Desktop | > 1024px |
| Tablet | 768px – 1024px |
| Mobile | < 768px |
| Small Mobile | < 480px |

---

## 🎨 Design System

### Color Palette
```css
--cyan:   #00F5FF   /* Primary accent */
--purple: #BF00FF   /* Secondary accent */
--blue:   #0080FF   /* Tertiary */
--green:  #00FF88   /* Success */
--orange: #FF6B00   /* Warning */
--pink:   #FF0080   /* Error / highlight */
--bg:     #04050A   /* Background */
```

### Typography
- **Display**: Sora (headings, numbers)
- **Body**: DM Sans (paragraphs, UI)
- **Mono**: Space Mono (codes, prices, PNR)

---

## 📄 License

MIT License — see [LICENSE](LICENSE) file.

---

## 🙏 Credits

Built with ❤️ and [Claude AI](https://anthropic.com) by Ishan Sharma.

> *"Travel at the Speed of AI"*
