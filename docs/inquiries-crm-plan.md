> Saved 2026-12-01. On hold until the firm has reviewed the website and decided on its email inbox, CRM and other applications. Nothing here has been built yet.

# Inquiries end to end: emails, database, intake CRM, phone app

## Context
The site's contact form (`src/lib/components/form/contact-form.svelte` → `src/routes/inquire/+server.js`) already sends two emails through Resend:
- the inquiry, to `info@ridoutbarron.com`;
- a courtesy auto-reply to the visitor.

Nothing is stored. If the firm's email fails or is deleted, the inquiry is lost. There's also no spam protection, no record of what happened next, and no way for the team to track follow-ups.

The user wants four things: a proper confirmation email, the firm's email plus a database record, a web CRM, and a mobile app.

**Decisions confirmed with the user:**
- **No existing practice-management software**, or unknown. The CRM becomes the firm's record of inquiries.
- **CRM v1 scope: intake only.** Web and phone inquiries, status, assignee, notes, reminders and simple reports. No client matters, billing or trust accounting.
- **Mobile: an installable web app (PWA)** built from the same CRM. No app stores.
- **Data stays in Canada.**

**Constraints:**
- **Confidentiality:** this is a law firm. Inquiries can hold sensitive facts before any lawyer-client relationship exists.
- **Privacy law:** Alberta PIPA (and PIPEDA), plus the Law Society of Alberta's guidance on cloud services.
- **Shared inbox:** every message goes to the firm's one inbox, never to a named lawyer.
- **Copy review:** the firm approves all client-facing copy.

## Recommended stack
| Need | Choice | Why |
|---|---|---|
| Database, auth, files | **Supabase**, region **Canada (Central), ca-central-1** | Postgres in Canada with row-level security, built-in auth with Microsoft sign-in, realtime for live CRM updates, daily backups and point-in-time restore (Pro plan) |
| Staff sign-in | **Microsoft 365 (Entra ID)** through Supabase's Azure provider, limited to the firm's domain | The firm already uses Microsoft (Teams), so there's no new password, and MFA and offboarding stay in M365 |
| Email | **Resend** (already used), on a verified `ridoutbarron.com` domain with SPF, DKIM and DMARC | Fewer messages land in spam |
| Spam protection | **Cloudflare Turnstile**, a honeypot field and a per-IP rate limit | Turnstile is free and has no image puzzles |
| CRM app | **A separate SvelteKit app** at `crm.ridoutbarron.com`, on Vercel, server-rendered and never prerendered | Same skills as the site, kept apart from the public site for security |
| Phone app | The CRM as a **PWA**: manifest, service worker and Web Push | One codebase; push works on Android and on iOS 16.4+ once it's added to the home screen |

**Running costs:** about US$25/month for Supabase Pro. Resend's free tier (3,000 emails a month) covers expected volume. Turnstile is free. Vercel stays on its current plan.

**Data residency:** Vercel's serverless functions may not run in Canada. Data *at rest* stays in Canada (Supabase), but it passes through Vercel in transit. I'll check Vercel's region list when building. This is a trade-off for the firm to accept, or not; the fallback is hosting the CRM on a Canadian host.

## Phase 1: the website side (do first; small)
Files: `src/routes/inquire/+server.js`, the contact form, a new `src/lib/server/db.js`, and `src/lib/server/emails/` for the templates.
1. **Save first, then email.** On a valid submission, insert the inquiry into Supabase using the server-only service key. This includes:
   - the context the form already carries (area, situation, guide article read, who it's for, urgent flag);
   - the source page;
   - a short reference such as `RB-2612-0042`.

   The database is the source of truth, so an email failure no longer loses an inquiry. If the insert fails, still send the firm's email, so nothing is lost while the database is down.
2. **Firm email:** as now (subject `[DEADLINE]` when urgent, reply-to the visitor), plus the reference and an "Open in CRM" link.
3. **Visitor confirmation email:**
   - branded HTML with a plain-text version;
   - signed "The Ridout Barron team", not a named lawyer;
   - it shows the reference, explains what happens next, gives the phone number for urgent matters, and states that no lawyer-client relationship exists yet;
   - it does **not** repeat the visitor's message back, so the confidential facts don't travel a second time.

   Draft copy goes to the firm for approval.
4. **Spam protection:** a Turnstile widget on the form (checked on the server), a hidden honeypot field, and a limit of about 5 submissions per IP address per hour. Rejected submissions are not stored.
5. **Privacy:**
   - a one-line notice under the form ("We use what you send only to respond to your inquiry…"), linking to an updated privacy page;
   - a retention rule. My suggestion is to delete inquiries that never became clients after 2 years; the firm decides.
6. **Environment:** add `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` and `TURNSTILE_SECRET` alongside `RESEND_API_KEY` in `src/env.js` and in Vercel.

## Phase 2: the intake CRM (web)
**Data model** (Postgres, with row-level security on every table):
- `contacts`: name, email, phone, preferred contact method.
- `inquiries`: reference, contact, source (web form / phone / walk-in / referral), area, situation, message, urgent, status, assignee, conflict-check result, next follow-up date, created and closed times.
- `activities`: a notes, calls and emails timeline for each inquiry, with author and time.
- `staff`: maps a Microsoft account to a role (lawyer, staff or admin).
- `audit_log`: who viewed or changed what. Triggers write to it; it is append-only.

**Screens:**
- **Inbox:** new and urgent first. Filters for status, area, assignee and "overdue follow-up".
- **Inquiry detail:** the message, context, timeline, status change, assignee, conflict-check checkbox and notes, and "Log a call".
- **New inquiry (phone or walk-in):** a quick form for calls taken at reception.
- **Reminders:** today's and overdue follow-ups.
- **Reports:** inquiries by month, area, source and outcome; average time to first contact.
- **Admin:** staff and roles, retention settings, export to CSV.

**Status flow:** New → Contacted → Conflict check → Consultation booked → Retained / Declined / No response.

**Look:** the site's own design system, adapted for a work tool: denser, keyboard-friendly, with the same fonts and colours.

**Live updates:** Supabase realtime adds a new inquiry to everyone's inbox without a refresh.

## Phase 3: the phone app (PWA)
- A web app manifest (name, icons, theme colour) and an install prompt.
- **Web Push** for new and urgent inquiries. Each person chooses which notifications they get. The notification text holds no names or details, only "New inquiry (urgent)".
- **Offline:** the app shell and the inbox list cached for reading. Inquiry details are *not* stored on the device, and signing out clears all cached data.
- Layouts for one-handed phone use: inbox, detail, log a call, and tap-to-call or tap-to-email.

## Later (not planned in detail)
- Replying to visitors from inside the CRM (sent through Resend and logged on the timeline).
- Booking the free first meeting as a Microsoft Teams event through Microsoft Graph.
- Moving matters into practice-management software if the firm adopts one; Clio has an API.

## Decisions the firm needs to make
1. Confirmation email copy. I'll draft it in Phase 1.
2. The retention period for inquiries that don't become clients.
3. Who receives push notifications, and for what.
4. Whether data passing through Vercel's functions outside Canada is acceptable, or the CRM needs a Canadian host.
5. Sign-off on the privacy notice wording, and its review against Law Society guidance.

## Verification
- **Phase 1:**
  - Submit the form on a Vercel preview deployment with a test Supabase project. Check that the row is created with a reference and both emails arrive with matching references.
  - Simulate a Resend failure: the row is kept and the visitor still sees success.
  - Check that a request with a bad Turnstile token and a honeypot hit are both rejected, and that the rate limit triggers.
- **Phase 2:**
  - Sign in with a test M365 account, and confirm a non-firm account is refused.
  - Row-level security: an anonymous Supabase key can read nothing.
  - Walk a status flow end to end, and check that the audit log records every change.
- **Phase 3:**
  - Install on Android Chrome and iOS Safari (16.4+) and receive a push notification for a test inquiry.
  - Signing out clears the cached data.
- **Throughout:** use the user's own dev server, never a second one alongside it. Commit only when asked.

When work resumes, each phase gets its own go-ahead, starting with Phase 1.
