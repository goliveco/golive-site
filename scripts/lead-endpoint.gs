/**
 * Golive website lead endpoint (Google Apps Script web app, owned by info@golive.co.ke). Version 3, Dec 2026.
 *
 * Every form on golive.co.ke posts here (booking card, chat, contact). Each lead is:
 *   1. added as a row to the "Golive website leads" Google Sheet (the record of truth), and
 *   2. emailed straight away to info@golive.co.ke, cc Patricia and Lincoln, with Reply-To set to the visitor.
 *
 * Built so that no lead is lost:
 *   - Saving and emailing are independent. If the Sheet fails, the email still goes (marked "NOT IN SHEET").
 *     If the email fails, the row is still saved and marked, and the visitor still gets a success.
 *     Only when both fail does the site get an error, so it retries and keeps the lead on the visitor's device.
 *   - The site retries failed sends. Each send carries a submission id (_sid); repeats are recognised and not saved twice.
 *   - Possible spam (the hidden "_honey" field filled in) is NOT thrown away: it goes to a "Spam check" tab.
 *   - Every row keeps the ad source: utm_*, gclid/gbraid/wbraid, landing page and lead reference.
 *   - Every field is checked here too (same rules as the site). A submission that fails goes to a "Needs check" tab, is
 *     still emailed to the team (subject starts "[Incomplete]"), and gets no auto-reply.
 *   - Follow-up (version 3): each new lead gets Status "New", an Owner (script property LEAD_OWNER) and a "Reply due"
 *     time (REPLY_SLA_HOURS working hours, default 1; working hours Mon-Sat 7:00-19:00 EAT).
 *     followUpCheck() (hourly) reminds the owner when a lead passes "Reply due" still "New", and escalates to both
 *     directors 3 working hours later. Setting Status stamps "First reply at" and, for "Contacted", a "Next follow-up"
 *     two working days on. dailyLeadCheck() (8 AM Nairobi) sends one digest: overdue leads and follow-ups due today.
 *   - Auto-reply: every accepted submission gets a branded confirmation with its reference and a booking link
 *     (script property SEND_CONFIRMATION = yes).
 *   - syncCalendarBookings() (trigger, hourly) copies bookings made directly on the Google Calendar booking page
 *     into the Sheet, so those leads are in the same list (they carry no ad source).
 *   - Confirmation email to the visitor is OFF until the directors approve it (script property SEND_CONFIRMATION = yes).
 *
 * Deploy (keeps the same web app URL, so the site needs no change):
 *   Deploy > Manage deployments > (the existing web app) > Edit > Version: New version > Deploy.
 *   Execute as: Me (info@golive.co.ke). Who has access: Anyone.
 * Then run setup() once from the editor and approve the permissions. It adds the new columns and the triggers.
 * Optional script properties (Project Settings > Script properties):
 *   BOOKING_CALENDAR_ID   calendar that holds "Website planning call" bookings (default: this account's main calendar)
 *   BOOKING_TITLE         words in the booking event title (default: "Website planning call")
 *   SEND_CONFIRMATION     "yes" to email visitors a confirmation (default: off)
 *   LEAD_OWNER            email of the person who replies to new leads (default: info@golive.co.ke)
 *   REPLY_SLA_HOURS       working hours to the first reply (default: 1)
 *   BOOKING_LINK          booking link in the auto-reply (default: https://golive.co.ke/#book)
 */
var TO = 'info@golive.co.ke';
var CC = 'patricia.warui@golive.co.ke,lincoln.kamwaro@golive.co.ke';
var COLUMNS = ['Received', 'Form', 'Name', 'Organisation', 'Email', 'Phone', 'Website', 'Sector', 'Requested time (EAT)', 'Message', 'Language', 'Page', 'lead_ref', 'utm_source', 'utm_medium', 'utm_campaign', 'referrer', 'All fields',
  // Added in version 2 (appended to the right of an existing sheet; older rows are left as they are).
  'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'Landing page', 'Ad click', 'submission_id', 'Alert email', 'Status', 'Owner', 'Notes',
  // Added in version 3: follow-up.
  'Reply due', 'First reply at', 'Next follow-up', 'Reminder sent', 'Escalated', 'Auto-reply'];
var SPAM_TAB = 'Spam check';
var CHECK_TAB = 'Needs check';
var STATUSES = ['New', 'Contacted', 'Call booked', 'Proposal sent', 'Won', 'Not a fit', 'Spam', 'No response'];
var OPEN_STATUSES = ['', 'New'];
var SITE = 'https://golive.co.ke';
var WHATSAPP = '+254 720 975 909';

/** Same rules as src/validate.ts on the site. Returns a list of problems (empty = fine). */
var RULES = {
  name: /^(?=(?:.*\p{L}){2})[\p{L}\p{M}' .-]{2,80}$/u,
  email: /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/,
  phone: /^\+?\d{9,15}$/,
  site: /^(https?:\/\/)?([A-Za-z0-9-]+\.)+[A-Za-z]{2,}(\/\S*)?$/i,
  orgJunk: /^(n\/?a|none|nil|null|no|nothing|test|testing|business|company|organi[sz]ation|self|me|private|[-.x_ ]+)$/i,
};
function problems_(form, v) {
  var out = [];
  if (!RULES.name.test(v.Name)) out.push('name');
  if (!RULES.email.test(v.Email)) out.push('email');
  if (v.Organisation.length < 2 || !/\p{L}/u.test(v.Organisation) || RULES.orgJunk.test(v.Organisation)) out.push('organisation');
  if (!RULES.phone.test(v.Phone)) out.push('phone');
  if (form === 'booking' && !v['Requested time (EAT)']) out.push('time');
  if ((form === 'booking' || form === 'contact') && v.Website !== 'None yet' && !RULES.site.test(v.Website)) out.push('website');
  if ((form === 'chat' || form === 'contact') && v.Message.length < 15) out.push('message');
  return out;
}

/** Adds working hours (Mon-Sat 7:00-19:00 Nairobi, UTC+3 all year: the Volume, Value, Velocity reply window) to a date. */
function addWorkingHours_(from, hours) {
  var EAT = 3 * 3600000, t = from.getTime() + EAT, left = hours * 60; // minutes, in "EAT clock" time
  for (var guard = 0; guard < 2000 && left > 0; guard++) {
    var d = new Date(t), day = d.getUTCDay(), mins = d.getUTCHours() * 60 + d.getUTCMinutes();
    if (day === 0 || mins >= CLOSE_H * 60) { t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1, OPEN_H); continue; }
    if (mins < OPEN_H * 60) { t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), OPEN_H); continue; }
    var step = Math.min(left, CLOSE_H * 60 - mins);
    t += step * 60000; left -= step;
  }
  return new Date(t - EAT);
}
var OPEN_H = 7, CLOSE_H = 19; // working day, EAT
var ESCALATE_AFTER_H = 3; // working hours after the reply was due
var NEXT_FOLLOW_UP_H = 24; // two working days
function owner_() { return props_().getProperty('LEAD_OWNER') || TO; }
function slaHours_() { return Number(props_().getProperty('REPLY_SLA_HOURS')) || 1; }
function isTest_(name) { return /^test/i.test(String(name).trim()); }

function props_() { return PropertiesService.getScriptProperties(); }

function book_() {
  var id = props_().getProperty('LEAD_SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  var ss = SpreadsheetApp.create('Golive website leads');
  props_().setProperty('LEAD_SHEET_ID', ss.getId());
  ss.getSheets()[0].setName('Leads');
  return ss;
}

/** A tab with the given columns; missing columns are added on the right, never reordered. Returns { sheet, cols }. */
function tab_(name, columns) {
  var ss = book_();
  var s = ss.getSheetByName(name) || ss.insertSheet(name);
  var lastCol = s.getLastColumn();
  var header = lastCol ? s.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  var missing = columns.filter(function (c) { return header.indexOf(c) === -1; });
  if (missing.length) {
    s.getRange(1, header.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
    header = header.concat(missing);
    s.setFrozenRows(1);
  }
  return { sheet: s, cols: header };
}

/** Appends one row by column name. Returns the row number. */
function append_(name, columns, values) {
  var t = tab_(name, columns);
  var row = t.cols.map(function (c) { return values[c] === undefined ? '' : values[c]; });
  t.sheet.appendRow(row);
  return t.sheet.getLastRow();
}

function setCell_(name, rowNum, column, value) {
  var t = tab_(name, COLUMNS);
  var i = t.cols.indexOf(column);
  if (i > -1) t.sheet.getRange(rowNum, i + 1).setValue(value);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return json_({ ok: true, service: 'Golive lead endpoint', version: 3 });
}

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function doPost(e) {
  var p = (e && e.parameter) || {};
  var pick = function (k) { return String(p[k] || p[k.toLowerCase()] || '').slice(0, 5000); };
  var fields = {};
  Object.keys(p).forEach(function (k) { if (k.charAt(0) !== '_') fields[k] = String(p[k]).slice(0, 5000); });
  var sid = String(p._sid || '').slice(0, 80);

  // Repeat of a send we already have (the site retries, and resends from its outbox): acknowledge, do nothing else.
  var cache = CacheService.getScriptCache();
  if (sid && cache.get('sid:' + sid)) return json_({ success: true, duplicate: true });

  var form = pick('_form') || 'website';
  var email = pick('Email').trim();
  var phone = pick('Phone').replace(/[\s().-]/g, '');
  var values = {
    'Received': new Date(), 'Form': form + (p._retry ? ' (resent: ' + p._retry + ')' : ''), 'Name': pick('Name'), 'Organisation': pick('Organisation'),
    'Email': email, 'Phone': phone, 'Website': pick('Website').trim(), 'Sector': pick('Sector') || pick('Need'),
    'Requested time (EAT)': pick('Requested time (EAT)'), 'Message': pick('Message') || pick('What they need') || pick('What do you need?'),
    'Language': pick('Language'), 'Page': pick('Page') || pick('landing_page'), 'lead_ref': pick('lead_ref'),
    'utm_source': pick('utm_source'), 'utm_medium': pick('utm_medium'), 'utm_campaign': pick('utm_campaign'), 'referrer': pick('referrer'),
    'utm_term': pick('utm_term'), 'utm_content': pick('utm_content'), 'gclid': pick('gclid'), 'gbraid': pick('gbraid'), 'wbraid': pick('wbraid'),
    'Landing page': pick('landing_page'), 'Ad click': (pick('gclid') || pick('gbraid') || pick('wbraid')) ? 'Google Ads' : (/cpc|paid/i.test(pick('utm_medium')) ? 'Paid (UTM)' : ''),
    'submission_id': sid, 'All fields': JSON.stringify(fields),
  };
  ['Name', 'Organisation', 'Message'].forEach(function (k) { values[k] = String(values[k]).trim(); });
  var issues = problems_(form, values);
  var received = values.Received;
  if (!issues.length) {
    values.Status = 'New';
    values.Owner = owner_();
    values['Reply due'] = addWorkingHours_(received, slaHours_());
  } else {
    values.Notes = 'Failed checks: ' + issues.join(', ');
  }
  var stored = {}; Object.keys(values).forEach(function (k) { stored[k] = values[k]; });
  if (phone) stored.Phone = "'" + phone; // keep the leading 0 / + (Sheets would turn it into a number)

  // Hidden spam trap filled in: keep it for a human check instead of dropping it (autofill can trip it).
  if (p._honey) {
    try { append_(SPAM_TAB, COLUMNS, values); } catch (err) { console.error('spam tab: ' + err); }
    return json_({ success: true });
  }

  var saved = false, rowNum = 0, sheetError = '';
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (sid && cache.get('sid:' + sid)) return json_({ success: true, duplicate: true }); // arrived while we waited
    rowNum = append_(issues.length ? CHECK_TAB : 'Leads', COLUMNS, stored);
    saved = true;
    if (sid) cache.put('sid:' + sid, '1', 21600); // 6 hours
  } catch (err) {
    sheetError = String(err);
    console.error('sheet: ' + sheetError);
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }

  var mailed = false;
  try {
    var rows = Object.keys(fields).filter(function (k) { return fields[k]; }).map(function (k) {
      return '<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:bold">' + esc_(k) + '</td><td style="padding:6px 12px;border:1px solid #ddd">' + esc_(fields[k]).replace(/\n/g, '<br>') + '</td></tr>';
    }).join('');
    var source = values['Ad click'] ? '<p><strong>Source: ' + esc_(values['Ad click']) + '</strong> ' + esc_([values.utm_campaign, values.utm_term].filter(String).join(' / ')) + '</p>' : '';
    var warn = saved ? '' : '<p style="color:#b42318"><strong>NOT IN SHEET:</strong> the Google Sheet could not be updated (' + esc_(sheetError) + '). Please add this lead by hand.</p>';
    var subject = (saved ? '' : '[NOT IN SHEET] ') + (issues.length ? '[Incomplete] ' : '') + (pick('_subject') || '[Golive lead] Website enquiry');
    var due = issues.length ? '<p style="color:#b42318"><strong>Incomplete:</strong> failed checks (' + esc_(issues.join(', ')) + '). Saved in the "' + CHECK_TAB + '" tab. No auto-reply was sent.</p>'
      : '<p><strong>Owner:</strong> ' + esc_(values.Owner) + ' &nbsp; <strong>Reply by:</strong> ' + Utilities.formatDate(values['Reply due'], 'Africa/Nairobi', 'EEE d MMM, HH:mm') + ' EAT</p>';
    var mail = { to: TO, cc: CC, subject: subject.slice(0, 250), name: 'Golive website',
      htmlBody: warn + '<p>New lead from golive.co.ke (' + esc_(form) + ' form):</p>' + due + source + '<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' + rows + '</table><p style="color:#666;font-size:12px">' + (saved ? 'Logged in the "Golive website leads" Google Sheet (' + (issues.length ? CHECK_TAB : 'Leads') + ' tab, row ' + rowNum + '). Set its Status when you have replied.' : '') + '</p>' };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) mail.replyTo = email;
    MailApp.sendEmail(mail);
    mailed = true;
  } catch (err) {
    console.error('mail: ' + err);
  }
  var tabName = issues.length ? CHECK_TAB : 'Leads';
  if (saved) { try { setCell_(tabName, rowNum, 'Alert email', mailed ? 'sent' : 'FAILED - check this lead'); } catch (x) {} }

  if (!issues.length && (saved || mailed) && props_().getProperty('SEND_CONFIRMATION') === 'yes') {
    var replied = confirm_(values);
    if (saved) { try { setCell_(tabName, rowNum, 'Auto-reply', replied ? 'sent' : 'FAILED'); } catch (x) {} }
  }

  if (!saved && !mailed) return json_({ success: false, error: 'not stored' }); // the site retries and keeps it on the device
  return json_({ success: true, ref: values.lead_ref });
}

/** Auto-reply to the visitor (script property SEND_CONFIRMATION = yes). British English, value-led, no prices. Returns true if sent. */
function confirm_(v) {
  if (!RULES.email.test(v.Email)) return false;
  try {
    var first = esc_(String(v.Name || '').split(/\s+/)[0] || 'there');
    var when = v['Requested time (EAT)'];
    var book = props_().getProperty('BOOKING_LINK') || SITE + '/#book';
    var wa = 'https://wa.me/' + WHATSAPP.replace(/\D/g, '');
    var p = function (t) { return '<p style="margin:0 0 16px">' + t + '</p>'; };
    var btn = function (href, label) { return '<p style="margin:24px 0"><a href="' + href + '" style="background:#6f2ae8;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;display:inline-block">' + label + '</a></p>'; };
    var intro = when
      ? p('Thank you for requesting a website planning call for <strong>' + esc_(when) + '</strong>. We will confirm the time with a calendar invite within one working day. If that time no longer suits you, simply reply to this email and we will find another.') +
        p('To make the 30 minutes count, it helps to have to hand: your current website (if you have one), who you most want to reach, and what you want them to do: enquire, book, apply, register or donate.')
      : p('Thank you for getting in touch with Golive Interactive. Your message is with our team and you will usually hear from us within the hour (Monday to Saturday, 7am to 7pm East Africa Time).') +
        p('If you would like to move faster, book a 30-minute website planning call. We look at how your website turns visitors into enquiries, bookings or donations, and what would make the biggest difference.') +
        btn(book, 'Book a planning call');
    var html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#14111f;max-width:560px">' +
      '<p style="margin:0 0 24px;font-size:20px;font-weight:bold;color:#6f2ae8">Golive</p>' +
      p('Hello ' + first + ',') + intro +
      (v.lead_ref ? p('Your reference: <strong>' + esc_(v.lead_ref) + '</strong>') : '') +
      p('Prefer to talk now? WhatsApp us on <a href="' + wa + '" style="color:#6f2ae8">' + WHATSAPP + '</a> or reply to this email.') +
      p('Warm regards,<br>The Golive team') +
      '<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #e6e3ee;font-size:12px;color:#6b6780">Golive Interactive, Nairobi. Turn interest into action.<br>' +
      'We connect websites and marketing to lead capture, follow-up and reporting for financial institutions, healthcare, education and NGOs.<br>' +
      '<a href="' + SITE + '" style="color:#6b6780">golive.co.ke</a> &middot; <a href="' + SITE + '/privacy" style="color:#6b6780">Privacy notice</a><br>' +
      'You are receiving this because you contacted us through golive.co.ke. It is a one-off reply, not a newsletter.</p></div>';
    var text = html.replace(/<br>/g, '\n').replace(/<\/p>/g, '\n\n').replace(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g, '$2 ($1)').replace(/<[^>]+>/g, '').replace(/&middot;/g, '·').replace(/&amp;/g, '&');
    MailApp.sendEmail({ to: v.Email, subject: when ? 'Your Golive planning call request' : 'We have your message - Golive', body: text, htmlBody: html, name: 'Golive Interactive', replyTo: TO });
    return true;
  } catch (err) { console.error('confirmation: ' + err); return false; }
}

/** Rows of the Leads tab as objects, with their row numbers. */
function leads_() {
  var t = tab_('Leads', COLUMNS);
  var last = t.sheet.getLastRow();
  if (last < 2) return { t: t, rows: [] };
  var data = t.sheet.getRange(2, 1, last - 1, t.cols.length).getValues();
  return { t: t, rows: data.map(function (r, i) { var o = { _row: i + 2 }; t.cols.forEach(function (c, j) { o[c] = r[j]; }); return o; }) };
}
function line_(x) {
  return '<li>Row ' + x._row + ': <strong>' + esc_(x.Name) + '</strong>, ' + esc_(x.Organisation || '(no organisation)') + ' (' + esc_(x.Form) + ', ' +
    (x.Received instanceof Date ? Utilities.formatDate(x.Received, 'Africa/Nairobi', 'd MMM HH:mm') + ' EAT' : '') + (x['Ad click'] ? ', from ' + esc_(x['Ad click']) : '') +
    ')' + (x.Email ? ' &middot; <a href="mailto:' + esc_(x.Email) + '">' + esc_(x.Email) + '</a>' : '') + (x.Phone ? ' &middot; ' + esc_(x.Phone) : '') + (x.Owner ? ' &middot; owner ' + esc_(x.Owner) : '') + '</li>';
}
function isOpen_(x) { return OPEN_STATUSES.indexOf(String(x.Status).trim()) > -1 && !isTest_(x.Name); }
function dueOf_(x) { return x['Reply due'] instanceof Date ? x['Reply due'] : (x.Received instanceof Date ? addWorkingHours_(x.Received, slaHours_()) : null); }

/** Hourly: remind the owner when a new lead passes its reply time, and escalate to both directors 3 working hours later. */
function followUpCheck() {
  var L = leads_(), now = new Date(), url = book_().getUrl();
  L.rows.forEach(function (x) {
    if (!isOpen_(x)) return;
    var due = dueOf_(x);
    if (!due || now < due) return;
    if (!x['Reminder sent']) {
      MailApp.sendEmail({ to: x.Owner || owner_(), name: 'Golive website', subject: '[Golive leads] Reply due: ' + String(x.Name).trim() + (x.Organisation ? ', ' + String(x.Organisation).trim() : ''),
        htmlBody: '<p>This lead was due a reply by ' + Utilities.formatDate(due, 'Africa/Nairobi', 'EEE d MMM, HH:mm') + ' EAT and is still "New":</p><ul>' + line_(x) + '</ul>' +
          '<p>Reply to them (email or WhatsApp), then set Status in <a href="' + url + '">the Sheet</a>: Contacted, Call booked, Not a fit or Spam. If there is still no reply ' + ESCALATE_AFTER_H + ' working hours after it was due, this goes to both directors.</p>' });
      setCell_('Leads', x._row, 'Reminder sent', now);
    } else if (!x.Escalated && now >= addWorkingHours_(due, ESCALATE_AFTER_H)) {
      MailApp.sendEmail({ to: TO, cc: CC, name: 'Golive website', subject: '[ESCALATION] Lead not answered: ' + String(x.Name).trim(),
        htmlBody: '<p>This website lead has had no reply for more than ' + ESCALATE_AFTER_H + ' working hours after it was due (owner reminded ' + Utilities.formatDate(new Date(x['Reminder sent']), 'Africa/Nairobi', 'EEE d MMM, HH:mm') + ' EAT):</p><ul>' + line_(x) + '</ul>' +
          '<p>Please pick an owner and reply today, then set Status in <a href="' + url + '">the Sheet</a>.</p>' });
      setCell_('Leads', x._row, 'Escalated', now);
    }
  });
}

/** Daily 8 AM Nairobi digest: leads still "New" past their reply time, and follow-ups due today. */
function dailyLeadCheck() {
  var L = leads_(), now = new Date();
  var overdue = L.rows.filter(function (x) { var d = dueOf_(x); return isOpen_(x) && d && d < now; });
  var today = Utilities.formatDate(now, 'Africa/Nairobi', 'yyyyMMdd');
  var follow = L.rows.filter(function (x) {
    return !isTest_(x.Name) && ['Contacted', 'Call booked', 'Proposal sent'].indexOf(String(x.Status).trim()) > -1 &&
      x['Next follow-up'] instanceof Date && Utilities.formatDate(x['Next follow-up'], 'Africa/Nairobi', 'yyyyMMdd') <= today;
  });
  if (!overdue.length && !follow.length) return;
  var html = (overdue.length ? '<p><strong>Waiting for a first reply (' + overdue.length + '):</strong></p><ul>' + overdue.map(line_).join('') + '</ul>' : '') +
    (follow.length ? '<p><strong>Follow-up due today (' + follow.length + '):</strong></p><ul>' + follow.map(line_).join('') + '</ul>' : '') +
    '<p><a href="' + book_().getUrl() + '">Open the Sheet</a>. After each touch, update Status and set the next follow-up date. Suggested rhythm: day 0, day 2, day 5, then "No response".</p>';
  MailApp.sendEmail({ to: TO, cc: CC, name: 'Golive website', subject: '[Golive leads] ' + overdue.length + ' waiting for a reply, ' + follow.length + ' follow-up(s) due', htmlBody: html });
}

/** Installable on-edit trigger: when Status changes, stamp "First reply at" and plan the next follow-up. */
function onLeadEdit(e) {
  try {
    var sh = e.range.getSheet();
    if (sh.getName() !== 'Leads' || e.range.getRow() < 2) return;
    var t = tab_('Leads', COLUMNS);
    if (e.range.getColumn() !== t.cols.indexOf('Status') + 1) return;
    var row = e.range.getRow(), val = String(e.value || '').trim(), now = new Date();
    var cell = function (n) { return sh.getRange(row, t.cols.indexOf(n) + 1); };
    if (val && val !== 'New' && !cell('First reply at').getValue()) cell('First reply at').setValue(now);
    if (['Contacted', 'Call booked', 'Proposal sent'].indexOf(val) > -1) cell('Next follow-up').setValue(addWorkingHours_(now, NEXT_FOLLOW_UP_H));
    if (['Won', 'Not a fit', 'Spam', 'No response'].indexOf(val) > -1) cell('Next follow-up').clearContent();
  } catch (err) { console.error('onLeadEdit: ' + err); }
}

/** Copies bookings made directly on the Google Calendar booking page into the Sheet (once each). */
function syncCalendarBookings() {
  var calId = props_().getProperty('BOOKING_CALENDAR_ID');
  var title = (props_().getProperty('BOOKING_TITLE') || 'Website planning call').toLowerCase();
  var cal = calId ? CalendarApp.getCalendarById(calId) : CalendarApp.getDefaultCalendar();
  if (!cal) { console.error('Booking calendar not found: ' + calId); return; }
  var seen = JSON.parse(props_().getProperty('SYNCED_EVENTS') || '[]');
  var now = new Date();
  var events = cal.getEvents(new Date(now.getTime() - 2 * 86400000), new Date(now.getTime() + 62 * 86400000));
  events.forEach(function (ev) {
    if (ev.getTitle().toLowerCase().indexOf(title) === -1 || seen.indexOf(ev.getId()) > -1) return;
    if (ev.getDateCreated().getTime() < now.getTime() - 3 * 86400000) { seen.push(ev.getId()); return; } // older bookings: skip
    var guests = ev.getGuestList().map(function (g) { return g.getEmail(); }).filter(function (m) { return !/@golive\.co\.ke$/i.test(m); });
    append_('Leads', COLUMNS, {
      'Received': ev.getDateCreated(), 'Form': 'google-calendar-booking', 'Name': ev.getTitle(), 'Email': guests.join(', '),
      'Requested time (EAT)': Utilities.formatDate(ev.getStartTime(), 'Africa/Nairobi', 'EEEE d MMMM, h:mm a') + ' EAT',
      'Message': String(ev.getDescription() || '').slice(0, 2000), 'submission_id': 'cal:' + ev.getId(), 'Alert email': 'Google Calendar notified',
    });
    seen.push(ev.getId());
  });
  props_().setProperty('SYNCED_EVENTS', JSON.stringify(seen.slice(-300)));
}

/** Run once after deploying: adds the new columns, the Status list, text format for phones, and the triggers. */
function setup() {
  var t = tab_('Leads', COLUMNS);
  tab_(SPAM_TAB, COLUMNS);
  tab_(CHECK_TAB, COLUMNS);
  var col = function (n) { return t.sheet.getRange(2, t.cols.indexOf(n) + 1, t.sheet.getMaxRows() - 1, 1); };
  col('Status').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(true).build());
  col('Phone').setNumberFormat('@');
  ['Reply due', 'First reply at', 'Next follow-up', 'Reminder sent', 'Escalated'].forEach(function (n) { col(n).setNumberFormat('ddd d mmm yyyy, hh:mm'); });
  // Existing open leads: Status "New", the default owner and a reply time, so the follow-up checks pick them up.
  leads_().rows.forEach(function (x) {
    if (isTest_(x.Name) || String(x.Status).trim()) return;
    setCell_('Leads', x._row, 'Status', 'New');
    if (!x.Owner) setCell_('Leads', x._row, 'Owner', owner_());
    if (!(x['Reply due'] instanceof Date) && x.Received instanceof Date) setCell_('Leads', x._row, 'Reply due', addWorkingHours_(x.Received, slaHours_()));
  });
  MailApp.getRemainingDailyQuota();
  ScriptApp.getProjectTriggers().forEach(function (tr) {
    if (['dailyLeadCheck', 'syncCalendarBookings', 'followUpCheck', 'onLeadEdit'].indexOf(tr.getHandlerFunction()) > -1) ScriptApp.deleteTrigger(tr);
  });
  ScriptApp.newTrigger('dailyLeadCheck').timeBased().everyDays(1).atHour(8).inTimezone('Africa/Nairobi').create();
  ScriptApp.newTrigger('syncCalendarBookings').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('followUpCheck').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('onLeadEdit').forSpreadsheet(book_()).onEdit().create();
}

/** Test from the editor: saves a lead named "TEST" and emails the team. Delete the row afterwards. */
function testLead() {
  var res = doPost({ parameter: { _form: 'test', _subject: '[Golive lead] TEST - please ignore', _sid: 'TEST-' + Date.now(), Name: 'TEST lead', Organisation: 'Golive test', Email: TO, Phone: '0720975909', Message: 'Test from the Apps Script editor', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'test', gclid: 'TEST-GCLID', landing_page: '/ngo', lead_ref: 'GL-TEST' } });
  console.log(res.getContent());
}
