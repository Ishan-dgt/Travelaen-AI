/* ═══════════════════════════════════════════════════════════════════
   TravelGen AI — Payment Module
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ── Select payment method ── */
function selectPayment(method) {
  ['card','upi','netbanking','wallet'].forEach(m => {
    const btn  = document.getElementById('pm-' + m);
    const form = document.getElementById('payment-form-' + m);
    if (btn)  btn.classList.remove('selected');
    if (form) form.style.display = 'none';
  });
  const selBtn  = document.getElementById('pm-' + method);
  const selForm = document.getElementById('payment-form-' + method);
  if (selBtn)  selBtn.classList.add('selected');
  if (selForm) selForm.style.display = 'block';
}

/* ── UPI app selection ── */
function selectUPI(el) {
  el.closest('.upi-apps').querySelectorAll('.upi-app').forEach(a => {
    a.style.borderColor = '';
    a.style.background  = '';
  });
  el.style.borderColor = 'var(--cyan)';
  el.style.background  = 'rgba(0,245,255,0.06)';
}

/* ── Card number formatter ── */
function formatCardNum(el) {
  let v = el.value.replace(/\D/g,'').substring(0, 16);
  v = v.replace(/(.{4})/g, '$1 ').trim();
  el.value = v;
  const display = document.getElementById('card-num-display');
  if (display) display.textContent = v || '•••• •••• •••• ••••';
}

/* ── Expiry formatter ── */
function formatExpiry(el) {
  let v = el.value.replace(/\D/g,'');
  if (v.length > 2) v = v.substring(0,2) + '/' + v.substring(2,4);
  el.value = v;
}

/* ── Card holder name live preview ── */
function updateCardHolder(val) {
  const display = document.getElementById('card-holder-display');
  if (display) display.textContent = val.toUpperCase() || 'CARDHOLDER NAME';
}

/* ── Process payment ── */
function processPayment() {
  const btn = document.getElementById('pay-btn');
  if (btn) { btn.textContent = '🔄 Processing…'; btn.disabled = true; }

  setTimeout(() => {
    if (btn) { btn.textContent = '🔒 Pay & Confirm Booking'; btn.disabled = false; }
    showToast('🎉 Booking Confirmed! Ticket sent to your email.', 'success');
    setTimeout(() => {
      if (typeof showBoardingPass === 'function') showBoardingPass();
    }, 500);
  }, 2200);
}

/* ── Apply coupon ── */
function applyCoupon(input) {
  const code = input ? input.value.trim().toUpperCase() : '';
  const validCodes = {
    'TRAVELGEN20': 300,
    'FIRSTTRIP':   500,
    'GOAIR10':     180,
    'NEWUSER':     250,
  };
  if (validCodes[code]) {
    showToast(`🎉 Coupon ${code} applied! ₹${validCodes[code]} off`, 'success');
  } else if (code) {
    showToast('❌ Invalid coupon code', 'error');
  }
}
