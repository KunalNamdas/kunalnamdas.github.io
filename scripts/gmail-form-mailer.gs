/**
 * Website form mailer for kunalnamdas.github.io (Google Apps Script).
 *
 * Runs in Kunal's own Google account, so every email is sent FROM
 * kunaalnamdas@gmail.com as "Kunal Namdas":
 *   1. A lead email to Kunal with everything the visitor typed
 *      (Reply goes straight to the visitor).
 *   2. An automatic thank-you email to the visitor
 *      (Reply goes straight to Kunal).
 *
 * Setup (once, signed in as kunaalnamdas@gmail.com):
 *   script.google.com → New project → paste this file → Save
 *   Deploy → New deployment → type "Web app"
 *     Execute as: Me    Who has access: Anyone
 *   Authorize (allow "Send email as you") → copy the Web app URL (…/exec)
 *   Put that URL in src/lib/forms.ts (APPS_SCRIPT_URL).
 * After editing this script: Deploy → Manage deployments → Edit → New version.
 *
 * Abuse limits: the thank-you email has fixed text (only a short, cleaned
 * first name is inserted), goes to each address at most once a day, and
 * stops after DAILY_AUTOREPLY_CAP a day. Gmail's own limit is ~100
 * recipients a day for a free account.
 */

const OWNER = 'kunaalnamdas@gmail.com'
const OWNER_NAME = 'Kunal Namdas'
const SITE = 'https://kunalnamdas.github.io'
const LINKEDIN = 'https://www.linkedin.com/in/kunalnamdas/'
const DAILY_AUTOREPLY_CAP = 40
const DAILY_LEAD_CAP = 60

const REPORTS = {
  'ai-llm': 'AI / LLM Application Penetration Test',
  'web-application': 'Web Application & API Penetration Test',
  api: 'API Penetration Test (REST & GraphQL)',
  network: 'External & Internal Network Penetration Test',
  cloud: 'AWS Cloud Penetration Test & Configuration Review',
  'red-team': 'Red Team Engagement & Adversary Simulation',
  mobile: 'Mobile Application Penetration Test (Android & iOS)',
}

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}')
    if (d.botcheck) return json({ success: true }) // honeypot filled: pretend success, send nothing

    const email = String(d.email || '').trim()
    if (email.length > 254 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(email)) {
      return json({ success: false, message: 'Invalid email address.' })
    }
    if (!underCap('lead', DAILY_LEAD_CAP)) return json({ success: false, message: 'Daily limit reached.' })

    // 1) Lead email to Kunal
    const fields = d.fields && typeof d.fields === 'object' ? d.fields : {}
    const rows = Object.keys(fields)
      .slice(0, 20)
      .map(
        (k) =>
          '<tr><th style="text-align:left;vertical-align:top;padding:8px 12px;background:#f4f4f5;border:1px solid #e4e4e7;white-space:nowrap">' +
          esc(k) +
          '</th><td style="padding:8px 12px;border:1px solid #e4e4e7">' +
          esc(fields[k]).replace(/\n/g, '<br>') +
          '</td></tr>',
      )
      .join('')
    MailApp.sendEmail({
      to: OWNER,
      subject: clip(d.subject || 'Website form', 150),
      replyTo: email,
      name: 'kunalnamdas.github.io form',
      htmlBody:
        '<div style="font:14px/1.5 Arial,sans-serif;color:#18181b">' +
        '<p>New submission from your website. <b>Reply to this email to answer ' +
        esc(email) +
        ' directly.</b></p><table style="border-collapse:collapse">' +
        rows +
        '</table></div>',
    })

    // 2) Thank-you email to the visitor, from Kunal's Gmail
    if (canAutoReply(email)) {
      const first = firstName(d.name)
      const slug = REPORTS[d.report] ? d.report : ''
      const msg = d.kind === 'download' && slug ? downloadReply(first, slug) : enquiryReply(first)
      MailApp.sendEmail({ to: email, subject: msg.subject, htmlBody: msg.html, name: OWNER_NAME, replyTo: OWNER })
    }
    return json({ success: true })
  } catch (err) {
    return json({ success: false, message: String(err) })
  }
}

function doGet() {
  return json({ ok: true, service: 'kunalnamdas.github.io form mailer' })
}

function enquiryReply(first) {
  return {
    subject: 'Thanks for reaching out, I have your message',
    html: wrap(
      '<p>Hi ' +
        first +
        ',</p>' +
        '<p>Thanks for getting in touch. I have received your enquiry and I will reply personally within 24 hours with next steps and, where I can, a scoped plan and a fixed quote.</p>' +
        '<p>If anything is urgent, or you want to add details, just reply to this email. An NDA is available before you share anything sensitive.</p>' +
        '<p>Meanwhile you can see exactly what you would get: <a href="' +
        SITE +
        '/resources/sample-security-report">sample reports for every service</a>.</p>',
    ),
  }
}

function downloadReply(first, slug) {
  const title = REPORTS[slug]
  const page = SITE + '/resources/sample-security-report/' + slug
  const pdf = SITE + '/reports/kunal-namdas-sample-' + slug + '-report.pdf'
  return {
    subject: 'Your sample report: ' + title,
    html: wrap(
      '<p>Hi ' +
        first +
        ',</p>' +
        '<p>Thanks for downloading the sample <b>' +
        title +
        '</b> report. Here are your links, in case the download did not start:</p>' +
        '<p><a href="' +
        pdf +
        '">Download the PDF</a> &nbsp;·&nbsp; <a href="' +
        page +
        '">Read it online</a></p>' +
        '<p>The company in it is fictional, but the format is exactly what my clients receive. If you would like a test like this for your own systems, just reply to this email and tell me what you are building.</p>',
    ),
  }
}

function wrap(inner) {
  return (
    '<div style="font:15px/1.6 Arial,sans-serif;color:#18181b;max-width:560px">' +
    inner +
    '<p style="margin-top:24px">Best regards,<br><b>' +
    OWNER_NAME +
    '</b><br>AI / LLM Security · Red Teaming · Penetration Testing<br>' +
    '<a href="' +
    SITE +
    '">kunalnamdas.github.io</a> · <a href="' +
    LINKEDIN +
    '">LinkedIn</a></p></div>'
  )
}

/** One thank-you per address per day, and a daily cap overall. */
function canAutoReply(email) {
  const cache = CacheService.getScriptCache()
  const key = 'ar:' + Utilities.base64EncodeWebSafe(email.toLowerCase()).slice(0, 200)
  if (cache.get(key)) return false
  if (!underCap('autoreply', DAILY_AUTOREPLY_CAP)) return false
  cache.put(key, '1', 21600) // 6 h (cache maximum); the daily cap covers the rest
  return true
}

function underCap(name, cap) {
  const lock = LockService.getScriptLock()
  lock.waitLock(5000)
  try {
    const props = PropertiesService.getScriptProperties()
    const key = name + ':' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd')
    const n = Number(props.getProperty(key) || 0)
    if (n >= cap) return false
    props.setProperty(key, String(n + 1))
    return true
  } finally {
    lock.releaseLock()
  }
}

/** Letters only, max 30 chars, so the thank-you text cannot carry spam. */
function firstName(name) {
  const f = String(name || '')
    .trim()
    .split(/\s+/)[0]
    .replace(/[^\p{L}'-]/gu, '')
    .slice(0, 30)
  return f || 'there'
}

function clip(s, n) {
  return String(s).replace(/[\r\n]+/g, ' ').slice(0, n)
}

function esc(s) {
  return String(s == null ? '' : s)
    .slice(0, 5000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)
}
