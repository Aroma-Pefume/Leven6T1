/* ═══════════════════════════════════════════════════════════════
   LEVEN6 — Netlify Function: /api/contact
   Handles contact form submissions.
   Sends:
     → Admin notification  → umarhunais2023@gmail.com + ucode464@gmail.com
     → Customer confirmation → reply to submitter
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const nodemailer = require('nodemailer');
const { contactCustomerEmail, contactAdminEmail } = require('./emailTemplates');

// ── Nodemailer transporter (created once per cold start) ──────
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,   // Gmail App Password — NOT your regular password
  },
});

// ── CORS headers ──────────────────────────────────────────────
const HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

// ── Handler ───────────────────────────────────────────────────
exports.handler = async function (event) {

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: HEADERS, body: '' };
  }

  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: HEADERS,
      body: JSON.stringify({ success: false, message: 'Method not allowed.' }),
    };
  }

  try {
    // ── Parse body ─────────────────────────────────────────
    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch {
      return {
        statusCode: 400,
        headers: HEADERS,
        body: JSON.stringify({ success: false, message: 'Invalid request body.' }),
      };
    }

    const { name, email, phone, subject, message } = body;

    // ── Validation ──────────────────────────────────────────
    if (!name || !name.trim()) {
      return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ success: false, message: 'Name is required.' }) };
    }
    if (!email || !email.trim()) {
      return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ success: false, message: 'Email is required.' }) };
    }
    if (!message || !message.trim()) {
      return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ success: false, message: 'Message is required.' }) };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ success: false, message: 'Invalid email address.' }) };
    }

    const data = {
      name:    name.trim(),
      email:   email.trim(),
      phone:   phone?.trim() || null,
      subject: subject?.trim() || 'General Enquiry',
      message: message.trim(),
    };

    // ── Admin emails (both recipients) ──────────────────────
    const adminEmails = [
      process.env.ADMIN_EMAIL_1 || 'umarhunais2023@gmail.com',
      process.env.ADMIN_EMAIL_2 || 'ucode464@gmail.com',
    ];

    const adminHtml = contactAdminEmail(data);
    const customerHtml = contactCustomerEmail(data);

    // ── Send all emails concurrently ────────────────────────
    await Promise.all([
      // Admin 1
      transporter.sendMail({
        from:    `"Leven6 Website" <${process.env.EMAIL_USER}>`,
        to:      adminEmails[0],
        subject: `[LEVEN6] New Contact: ${data.name} — ${data.subject}`,
        html:    adminHtml,
      }),
      // Admin 2
      transporter.sendMail({
        from:    `"Leven6 Website" <${process.env.EMAIL_USER}>`,
        to:      adminEmails[1],
        subject: `[LEVEN6] New Contact: ${data.name} — ${data.subject}`,
        html:    adminHtml,
      }),
      // Customer confirmation
      transporter.sendMail({
        from:    `"Leven6 Creative" <${process.env.EMAIL_USER}>`,
        to:      data.email,
        subject: `We've received your message — Leven6`,
        html:    customerHtml,
      }),
    ]);

    console.log(`[Leven6] Contact emails sent for: ${data.name} <${data.email}>`);

    return {
      statusCode: 200,
      headers: HEADERS,
      body: JSON.stringify({
        success: true,
        message: 'Your message has been received. We will respond within 24 hours.',
      }),
    };

  } catch (err) {
    console.error('[Leven6] /api/contact error:', err.message);
    return {
      statusCode: 500,
      headers: HEADERS,
      body: JSON.stringify({
        success: false,
        message: 'Failed to send message. Please try again or email us directly.',
      }),
    };
  }
};
