/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — 3D Globe (Canvas API)
   ═══════════════════════════════════════════════════════════════════ */

(function initGlobe() {
  const heroCanvas = document.getElementById('hero-canvas');
  if (!heroCanvas) return;
  const hCtx = heroCanvas.getContext('2d');

  let W, H, cx, cy, radius;
  let rotAngle = 0;

  // 300 dots distributed on sphere surface
  const DOTS = Array.from({ length: 300 }, () => {
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    return {
      theta, phi,
      color: Math.random() < .15 ? '#00F5FF' : Math.random() < .25 ? '#00FF88' : 'rgba(255,255,255,0.25)',
      size:  Math.random() < .1  ? 2.5 : 1.2
    };
  });

  // Major world city coordinates (lat, lon)
  const CITIES = [
    { lat:  28.6, lon:  77.2, label: 'DEL' },
    { lat:  19.0, lon:  72.8, label: 'BOM' },
    { lat:  22.5, lon:  88.3, label: 'CCU' },
    { lat:  13.0, lon:  80.2, label: 'MAA' },
    { lat:  48.8, lon:   2.3, label: 'CDG' },
    { lat:  35.6, lon: 139.6, label: 'NRT' },
    { lat:  25.2, lon:  55.3, label: 'DXB' },
    { lat:   1.3, lon: 103.8, label: 'SIN' },
    { lat:  51.5, lon:  -0.1, label: 'LHR' },
    { lat:  40.7, lon: -74.0, label: 'JFK' },
    { lat: -33.8, lon: 151.2, label: 'SYD' },
    { lat:  34.0, lon: 118.2, label: 'LAX' }
  ];

  function resizeHero() {
    W = heroCanvas.width  = heroCanvas.offsetWidth  || innerWidth;
    H = heroCanvas.height = heroCanvas.offsetHeight || 500;
    cx = W / 2;
    cy = H / 2;
    radius = Math.min(W, H) * 0.32;
  }
  resizeHero();
  window.addEventListener('resize', resizeHero);

  // Convert lat/lon to 3D XYZ on sphere of given radius
  function latLonToXYZ(lat, lon, r) {
    const phi   = (90 - lat)  * Math.PI / 180;
    const theta = (lon + 180) * Math.PI / 180;
    return {
      x: -r * Math.sin(phi) * Math.cos(theta),
      y:  r * Math.cos(phi),
      z:  r * Math.sin(phi) * Math.sin(theta)
    };
  }

  // Project 3D point to 2D canvas (simple perspective)
  function project3D(x, y, z, rot) {
    const cosR = Math.cos(rot), sinR = Math.sin(rot);
    const xr = x * cosR - z * sinR;
    const zr = x * sinR + z * cosR;
    const scale = 500 / (500 + zr);
    return {
      px: cx + xr * scale,
      py: cy + y  * scale,
      z: zr,
      visible: zr < 0    // facing viewer
    };
  }

  function drawGlobe(rot) {
    hCtx.clearRect(0, 0, W, H);

    // ── Globe glow ──
    const grad = hCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, 'rgba(0,128,255,0.06)');
    grad.addColorStop(0.6, 'rgba(0,245,255,0.03)');
    grad.addColorStop(1, 'transparent');
    hCtx.beginPath();
    hCtx.arc(cx, cy, radius * 1.1, 0, Math.PI * 2);
    hCtx.fillStyle = grad;
    hCtx.fill();

    // ── Outer ring ──
    hCtx.beginPath();
    hCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    hCtx.strokeStyle = 'rgba(0,245,255,0.12)';
    hCtx.lineWidth = 1;
    hCtx.stroke();

    // ── Longitude grid lines ──
    hCtx.strokeStyle = 'rgba(0,245,255,0.04)';
    hCtx.lineWidth = 0.5;
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      hCtx.beginPath();
      let first = true;
      for (let j = 0; j <= 60; j++) {
        const phi = (j / 60) * Math.PI - Math.PI / 2;
        const x = radius * Math.cos(phi) * Math.cos(angle + rot);
        const y = radius * Math.sin(phi);
        const z = radius * Math.cos(phi) * Math.sin(angle + rot);
        const proj = project3D(x, y, z, 0);
        if (proj.visible) {
          if (first) { hCtx.moveTo(proj.px, proj.py); first = false; }
          else        hCtx.lineTo(proj.px, proj.py);
        } else { first = true; }
      }
      hCtx.stroke();
    }

    // ── Latitude circles ──
    for (let lat = -60; lat <= 60; lat += 30) {
      const phi = lat * Math.PI / 180;
      const r2  = radius * Math.cos(phi);
      const yPos = cy + radius * Math.sin(phi);
      hCtx.beginPath();
      hCtx.ellipse(cx, yPos, r2, r2 * 0.15, 0, 0, Math.PI * 2);
      hCtx.strokeStyle = 'rgba(0,245,255,0.04)';
      hCtx.stroke();
    }

    // ── Dots ──
    DOTS.forEach(d => {
      const x = radius * Math.sin(d.phi) * Math.cos(d.theta + rot);
      const y = radius * Math.cos(d.phi);
      const z = radius * Math.sin(d.phi) * Math.sin(d.theta + rot);
      const proj = project3D(x, y, z, 0);
      if (proj.visible) {
        const alpha = Math.max(0, 1 - z / radius) * 0.85;
        hCtx.beginPath();
        hCtx.arc(proj.px, proj.py, d.size, 0, Math.PI * 2);
        // Parse color and inject alpha
        let col = d.color;
        if (col.startsWith('#')) {
          const r = parseInt(col.slice(1,3),16);
          const g = parseInt(col.slice(3,5),16);
          const b = parseInt(col.slice(5,7),16);
          col = `rgba(${r},${g},${b},${alpha})`;
        }
        hCtx.fillStyle = col;
        hCtx.fill();
      }
    });

    // ── City markers ──
    const t = Date.now() * 0.002;
    CITIES.forEach((city, idx) => {
      const p = latLonToXYZ(city.lat, city.lon, radius);
      // Apply rotation
      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      const xr = p.x * cosR - p.z * sinR;
      const zr = p.x * sinR + p.z * cosR;
      const proj = project3D(xr, p.y, zr, 0);
      if (proj.visible) {
        // Pulsing ring
        const pulse = (Math.sin(t + idx * 0.7) + 1) / 2;
        hCtx.beginPath();
        hCtx.arc(proj.px, proj.py, 3 + pulse * 5, 0, Math.PI * 2);
        hCtx.strokeStyle = `rgba(0,245,255,${0.4 - pulse * 0.3})`;
        hCtx.lineWidth = 1;
        hCtx.stroke();
        // Core dot
        hCtx.beginPath();
        hCtx.arc(proj.px, proj.py, 2.5, 0, Math.PI * 2);
        hCtx.fillStyle = '#00F5FF';
        hCtx.fill();
      }
    });

    // ── Flying airplane ──
    const planeLat = 20 + Math.sin(Date.now() * 0.0004) * 25;
    const planeLon = ((Date.now() * 0.022) % 360) - 180;
    const pp = latLonToXYZ(planeLat, planeLon, radius * 1.06);
    const cosR2 = Math.cos(rot), sinR2 = Math.sin(rot);
    const xr2 = pp.x * cosR2 - pp.z * sinR2;
    const zr2 = pp.x * sinR2 + pp.z * cosR2;
    const pProj = project3D(xr2, pp.y, zr2, 0);
    if (pProj.visible) {
      hCtx.font = '18px serif';
      hCtx.fillText('✈', pProj.px - 9, pProj.py + 6);
    }
  }

  // Animation loop (only draws when home page is active)
  (function animGlobe() {
    if (window.currentPage === 'home') {
      rotAngle -= 0.003;
      drawGlobe(rotAngle);
    }
    requestAnimationFrame(animGlobe);
  })();
})();
