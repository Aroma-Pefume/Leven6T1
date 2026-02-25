# 📧 Leven6 — Netlify Email System

Serverless contact form email system for the Leven6 website.
Built with Netlify Functions + Nodemailer + Gmail SMTP.

---

## What Happens When a User Submits the Contact Form

| Who         | What They Receive                                          |
|-------------|------------------------------------------------------------|
| **User**    | Confirmation email: "We've received your message"          |
| **umarhunais2023@gmail.com** | Full enquiry details + Reply button    |
| **ucode464@gmail.com**       | Full enquiry details + Reply button    |

---

## File Structure

```
your-leven6-project/
│
├── contact.html                    ← Updated (backend-integration.js added)
├── backend-integration.js          ← Intercepts form, calls /api/contact
├── netlify.toml                    ← Routes /api/contact → Netlify function
├── .env.example                    ← Copy → .env for local dev
├── .gitignore                      ← Excludes .env and node_modules
│
└── netlify/
    └── functions/
        ├── contact.js              ← Netlify serverless function
        ├── emailTemplates.js       ← HTML email templates
        └── package.json            ← nodemailer dependency
```

---

## Setup Guide

### STEP 1 — Add Files to Your Project

Copy these files into your Leven6 project folder exactly as structured above:

```
contact.html            → replace your existing contact.html
backend-integration.js  → add to root (same level as contact.html)
netlify.toml            → add to root
.env.example            → add to root
.gitignore              → add to root (or merge if you have one)

netlify/functions/contact.js         → create this folder + file
netlify/functions/emailTemplates.js  → create this file
netlify/functions/package.json       → create this file
```

---

### STEP 2 — Create a Gmail App Password

> ⚠️ You MUST use a Gmail App Password. Your regular Gmail password WILL NOT work.

1. Go to → **https://myaccount.google.com**
2. Click **Security** in the left sidebar
3. Under "How you sign in to Google", click **2-Step Verification**
   - If not enabled, enable it first (required)
4. Scroll to the bottom → click **App Passwords**
5. Under "Select app" → choose **Mail**
6. Under "Select device" → choose **Other (Custom name)**
7. Type: `Leven6`
8. Click **Generate**
9. **Copy the 16-character password** shown (e.g. `abcd efgh ijkl mnop`)
   - Remove the spaces → `abcdefghijklmnop`
   - Keep this safe — you'll need it in Step 3

---

### STEP 3 — Add Environment Variables in Netlify

1. Go to your Netlify dashboard → your Leven6 site
2. Click **Site Configuration** → **Environment Variables**
3. Click **Add a variable** and add these one by one:

| Key             | Value                                    |
|-----------------|------------------------------------------|
| `EMAIL_USER`    | `your_sending_gmail@gmail.com`           |
| `EMAIL_PASS`    | `abcdefghijklmnop` (your App Password)   |
| `ADMIN_EMAIL_1` | `umarhunais2023@gmail.com`               |
| `ADMIN_EMAIL_2` | `ucode464@gmail.com`                     |

4. Click **Save** after each one
5. **Redeploy your site** after adding all variables:
   - Go to **Deploys** → click **Trigger deploy** → **Deploy site**

---

### STEP 4 — Push to GitHub / Netlify

```bash
git add .
git commit -m "Add Leven6 email system"
git push
```

Netlify will auto-deploy. Once live, test the contact form.

---

### STEP 5 — Test It

1. Go to your live Leven6 site → contact page
2. Fill out the form completely
3. Click **Send Message**
4. Check:
   - ✅ Form hides and success state shows
   - ✅ `umarhunais2023@gmail.com` receives enquiry email
   - ✅ `ucode464@gmail.com` receives enquiry email
   - ✅ The submitter's email receives confirmation

---

## How It Works (Technical)

```
User fills form → backend-integration.js intercepts submit
→ POST /api/contact (JSON body)
→ netlify.toml redirects to /.netlify/functions/contact
→ contact.js validates input
→ nodemailer sends 3 emails concurrently:
    [1] Admin 1 (umarhunais2023@gmail.com)
    [2] Admin 2 (ucode464@gmail.com)
    [3] Customer confirmation
→ Returns { success: true }
→ backend-integration.js hides form, shows #formSuccess
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Form submits but no emails arrive | Check Netlify env vars — redeploy after adding |
| `EMAIL_PASS` error in function logs | Ensure you used App Password (not Gmail password) |
| Function returns 500 | Go to Netlify → Functions → contact → check logs |
| Emails land in spam | Add SPF record to your domain DNS |
| Form stays visible after submit | Check browser console for JS errors |
| `formSuccess` not showing | Confirm `id="formSuccess"` exists in contact.html |

---

## Local Development (Optional)

```bash
npm install -g netlify-cli
cp .env.example .env
# Fill in .env with real credentials
netlify dev
```

Visit `http://localhost:8888` — the form will call `http://localhost:8888/api/contact`.

---

## DO NOT

- ❌ Commit `.env` to git (it's in `.gitignore`)
- ❌ Use your regular Gmail password as `EMAIL_PASS`
- ❌ Share your App Password publicly
- ❌ Remove `netlify.toml` — it's required for routing
