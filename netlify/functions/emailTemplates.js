/* ═══════════════════════════════════════════════════════════════
   LEVEN6 — Email Templates
   Adapted from Aroma email template system.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ── Shared wrapper ─────────────────────────────────────────────
function wrap(title, bodyHTML) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #f0f0f0; font-family: 'Poppins', Arial, sans-serif; }
    .wrapper { max-width: 620px; margin: 40px auto; background: #fff; border-radius: 4px; overflow: hidden; }
    .header  { background: #0a0a0a; padding: 40px 48px 32px; text-align: center; }
    .logo    { font-family: Arial, sans-serif; font-size: 2.6rem; font-weight: 900;
               color: #c6a75e; letter-spacing: 0.25em; text-transform: uppercase; }
    .tagline { font-size: 0.68rem; color: rgba(198,167,94,0.5); letter-spacing: 0.4em;
               text-transform: uppercase; margin-top: 8px; }
    .body    { padding: 48px 48px 40px; }
    .greeting{ font-size: 1.3rem; font-weight: 600; color: #111; margin-bottom: 20px; }
    .text    { font-size: 0.9rem; color: #555; line-height: 1.9; margin-bottom: 16px; }
    .divider { border: none; border-top: 1px solid #eee; margin: 32px 0; }
    .card    { background: #fafafa; border: 1px solid #eee; border-radius: 4px;
               padding: 28px 32px; margin: 28px 0; }
    .card-title { font-size: 0.68rem; font-weight: 700; letter-spacing: 0.28em;
                  text-transform: uppercase; color: #c6a75e; margin-bottom: 18px; }
    .row     { display: flex; justify-content: space-between; padding: 10px 0;
               border-bottom: 1px solid #eee; font-size: 0.87rem; }
    .row:last-child { border-bottom: none; }
    .row .label { color: #888; }
    .row .value { color: #111; font-weight: 600; text-align: right; max-width: 60%; }
    .total-row  { display: flex; justify-content: space-between; padding: 16px 0 0;
                  margin-top: 12px; font-size: 1rem; font-weight: 700; color: #111; }
    .gold-strip { background: linear-gradient(135deg, #c6a75e, #a88a45);
                  padding: 20px 48px; text-align: center; }
    .gold-strip p { font-size: 0.8rem; color: rgba(255,255,255,0.88); letter-spacing: 0.06em;
                    line-height: 1.8; }
    .footer  { background: #0a0a0a; padding: 28px 48px; text-align: center; }
    .footer p { font-size: 0.73rem; color: rgba(255,255,255,0.3); line-height: 1.9; }
    .footer a { color: rgba(198,167,94,0.7); text-decoration: none; }
    .btn     { display: inline-block; background: #c6a75e; color: #0a0a0a; padding: 14px 36px;
               text-decoration: none; font-size: 0.8rem; font-weight: 700;
               letter-spacing: 0.2em; text-transform: uppercase; border-radius: 2px;
               margin: 24px 0 8px; }
    .signature { margin-top: 32px; font-size: 0.87rem; color: #555; line-height: 1.9; }
    .sig-name  { font-size: 1rem; color: #111; font-weight: 700; margin-top: 8px; }
    .sig-role  { font-size: 0.75rem; color: #c6a75e; letter-spacing: 0.18em;
                 text-transform: uppercase; }
  </style>
</head>
<body>
  <div class="wrapper">

    <!-- HEADER -->
    <div class="header">
      <div class="logo">LEVEN6</div>
      <div class="tagline">Creative Marketing Agency · Colombo</div>
    </div>

    <!-- BODY -->
    <div class="body">
      ${bodyHTML}
    </div>

    <!-- GOLD STRIP -->
    <div class="gold-strip">
      <p>Colombo, Sri Lanka &nbsp;·&nbsp; hello@leven6.com &nbsp;·&nbsp; +94 77 123 4567</p>
    </div>

    <!-- FOOTER -->
    <div class="footer">
      <p>
        © ${new Date().getFullYear()} Leven6 Creative Marketing Agency. All rights reserved.<br>
        <a href="#">Privacy Policy</a>
      </p>
    </div>

  </div>
</body>
</html>`;
}

// ══════════════════════════════════════════════════════════════
//  1. CONTACT FORM — email to CUSTOMER
// ══════════════════════════════════════════════════════════════
function contactCustomerEmail({ name, email, subject, message, phone }) {
  const refNum = '#L6-' + Date.now().toString().slice(-8);
  const body = `
    <p class="greeting">Hi ${name},</p>

    <p class="text">
      Thank you for reaching out to <strong>Leven6</strong>. We have received your message
      and will get back to you with the attention your enquiry deserves — typically
      within <strong>24 hours</strong>.
    </p>

    <div class="card">
      <div class="card-title">Your Enquiry Summary</div>
      <div class="row">
        <span class="label">Reference</span>
        <span class="value">${refNum}</span>
      </div>
      <div class="row">
        <span class="label">Subject</span>
        <span class="value">${subject || 'General Enquiry'}</span>
      </div>
      ${phone ? `<div class="row"><span class="label">Phone</span><span class="value">${phone}</span></div>` : ''}
      <div class="row">
        <span class="label">Your Message</span>
        <span class="value" style="font-style:italic;">"${message.substring(0, 200)}${message.length > 200 ? '…' : ''}"</span>
      </div>
      <div class="row">
        <span class="label">Submitted</span>
        <span class="value">${new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</span>
      </div>
    </div>

    <p class="text">
      In the meantime, feel free to explore our work or learn more about our services at
      <strong>leven6.com</strong>.
    </p>

    <hr class="divider">

    <div class="signature">
      Warm regards,
      <div class="sig-name">The Leven6 Team</div>
      <div class="sig-role">Creative Marketing Agency · Colombo, Sri Lanka</div>
    </div>
  `;
  return wrap(`Message Received — Leven6`, body);
}

// ══════════════════════════════════════════════════════════════
//  2. CONTACT FORM — notification email to ADMIN(S)
// ══════════════════════════════════════════════════════════════
function contactAdminEmail({ name, email, subject, message, phone }) {
  const body = `
    <p class="greeting">📬 New Contact Form Submission</p>

    <p class="text">
      A visitor has submitted the contact form on the Leven6 website. Details below.
    </p>

    <div class="card">
      <div class="card-title">Submission Details</div>
      <div class="row"><span class="label">Full Name</span><span class="value">${name}</span></div>
      <div class="row"><span class="label">Email</span><span class="value">${email}</span></div>
      ${phone ? `<div class="row"><span class="label">Phone</span><span class="value">${phone}</span></div>` : ''}
      <div class="row"><span class="label">Subject</span><span class="value">${subject || '—'}</span></div>
      <div class="row"><span class="label">Submitted At</span><span class="value">${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' })}</span></div>
    </div>

    <div class="card">
      <div class="card-title">Message</div>
      <p class="text" style="margin:0;">${message.replace(/\n/g, '<br>')}</p>
    </div>

    <div style="text-align:center;">
      <a class="btn" href="mailto:${email}?subject=Re: ${encodeURIComponent(subject || 'Your Leven6 Enquiry')}">Reply to ${name}</a>
    </div>
  `;
  return wrap(`[LEVEN6] New Contact: ${name}`, body);
}

// ══════════════════════════════════════════════════════════════
module.exports = { contactCustomerEmail, contactAdminEmail };
