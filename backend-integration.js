/* ═══════════════════════════════════════════════════════════════
   LEVEN6 — backend-integration.js
   ───────────────────────────────────────────────────────────────
   PURPOSE:
     Connects the Leven6 contact form to the Netlify email function.
     • Intercepts #contactForm submit → POST /api/contact
     • On success  → hides form, shows #formSuccess element
     • On failure  → shows inline error, re-enables button

   HOW TO ADD TO YOUR SITE:
     Add ONE line at the bottom of contact.html, just before </body>:
       <script src="backend-integration.js"></script>

   CONFIGURATION:
     BACKEND_URL is empty — Netlify handles routing via netlify.toml.
     No changes needed for production.
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Config ────────────────────────────────────────────────────
  // Leave empty — Netlify redirects /api/contact automatically.
  const BACKEND_URL = '';

  // ══════════════════════════════════════════════════════════════
  // CONTACT FORM — intercept submit → POST /api/contact
  // ══════════════════════════════════════════════════════════════
  function hookContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // Use capture phase so this fires before any existing handlers (e.g. script.js)
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      // ── Collect field values ────────────────────────────────
      const name    = (document.getElementById('cName')?.value    || '').trim();
      const email   = (document.getElementById('cEmail')?.value   || '').trim();
      const phone   = (document.getElementById('cPhone')?.value   || '').trim();
      const subject = (document.getElementById('cSubject')?.value || '').trim();
      const message = (document.getElementById('cMessage')?.value || '').trim();

      // ── Client-side guard ────────────────────────────────────
      if (!name || !email || !message) {
        _showInlineError(form, 'Please fill in your name, email, and message.');
        return;
      }

      // ── Disable submit button ────────────────────────────────
      const submitBtn = form.querySelector('[type="submit"]');
      const origHTML  = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled  = true;
        submitBtn.innerHTML = 'Sending…';
      }

      // ── Remove any previous error ────────────────────────────
      _clearInlineError(form);

      try {
        // ── POST to Netlify function ─────────────────────────
        const res  = await fetch(`${BACKEND_URL}/api/contact`, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({ name, email, phone, subject, message }),
        });

        const data = await res.json();

        if (res.ok && data.success) {
          // ── SUCCESS: hide form, reveal success block ────────
          form.style.display = 'none';

          const successEl = document.getElementById('formSuccess');
          if (successEl) {
            successEl.classList.add('show');
            successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }

        } else {
          // ── SERVER ERROR: show message, re-enable button ────
          throw new Error(data.message || 'Server error. Please try again.');
        }

      } catch (err) {
        console.error('[Leven6] Contact form error:', err.message);
        _showInlineError(form, err.message || 'Could not send message. Please try again.');

        if (submitBtn) {
          submitBtn.disabled  = false;
          submitBtn.innerHTML = origHTML;
        }
      }

    }, true); // ← capture: true so this runs BEFORE existing listeners
  }

  // ── Helpers ───────────────────────────────────────────────────
  function _showInlineError(form, msg) {
    _clearInlineError(form);
    const el = document.createElement('p');
    el.id        = '_l6FormError';
    el.textContent = msg;
    el.style.cssText = [
      'color:#c0392b',
      'font-size:0.85rem',
      'margin-top:12px',
      'font-weight:600',
      'text-align:center',
    ].join(';');
    form.appendChild(el);
  }

  function _clearInlineError(form) {
    const existing = document.getElementById('_l6FormError');
    if (existing) existing.remove();
  }

  // ══════════════════════════════════════════════════════════════
  // INIT
  // ══════════════════════════════════════════════════════════════
  function init() {
    hookContactForm();
    console.log('[Leven6 Backend Integration] ✅ Loaded');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
