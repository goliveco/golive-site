/**
 * Golive website lead endpoint (Google Apps Script web app, owned by info@golive.co.ke). Version 2, Dec 2026.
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
 *   - dailyLeadCheck() (trigger, daily ~8 AM Nairobi) emails the directors any lead still without a Status.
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
 *   SEND_CONFIRMATION     "yes" to email visitors a short confirmation (default: off)
 */
var TO = 'info@golive.co.ke';
var CC = 'patricia.warui@golive.co.ke,lincoln.kamwaro@golive.co.ke';
var COLUMNS = ['Received', 'Form', 'Name', 'Organisation', 'Email', 'Phone', 'Website', 'Sector', 'Requested time (EAT)', 'Message', 'Language', 'Page', 'lead_ref', 'utm_source', 'utm_medium', 'utm_campaign', 'referrer', 'All fields',
  // Added in version 2 (appended to the right of an existing sheet; older rows are left as they are).
  'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'Landing page', 'Ad click', 'submission_id', 'Alert email', 'Status', 'Owner', 'Notes'];
var SPAM_TAB = 'Spam check';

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
  return json_({ ok: true, service: 'Golive lead endpoint', version: 2 });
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
  var email = pick('Email');
  var values = {
    'Received': new Date(), 'Form': form + (p._retry ? ' (resent: ' + p._retry + ')' : ''), 'Name': pick('Name'), 'Organisation': pick('Organisation'),
    'Email': email, 'Phone': pick('Phone'), 'Website': pick('Website'), 'Sector': pick('Sector') || pick('Need'),
    'Requested time (EAT)': pick('Requested time (EAT)'), 'Message': pick('Message') || pick('What they need') || pick('What do you need?'),
    'Language': pick('Language'), 'Page': pick('Page') || pick('landing_page'), 'lead_ref': pick('lead_ref'),
    'utm_source': pick('utm_source'), 'utm_medium': pick('utm_medium'), 'utm_campaign': pick('utm_campaign'), 'referrer': pick('referrer'),
    'utm_term': pick('utm_term'), 'utm_content': pick('utm_content'), 'gclid': pick('gclid'), 'gbraid': pick('gbraid'), 'wbraid': pick('wbraid'),
    'Landing page': pick('landing_page'), 'Ad click': (pick('gclid') || pick('gbraid') || pick('wbraid')) ? 'Google Ads' : (/cpc|paid/i.test(pick('utm_medium')) ? 'Paid (UTM)' : ''),
    'submission_id': sid, 'All fields': JSON.stringify(fields),
  };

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
    rowNum = append_('Leads', COLUMNS, values);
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
    var subject = (saved ? '' : '[NOT IN SHEET] ') + (pick('_subject') || '[Golive lead] Website enquiry');
    var mail = { to: TO, cc: CC, subject: subject.slice(0, 250), name: 'Golive website',
      htmlBody: warn + '<p>New lead from golive.co.ke (' + esc_(form) + ' form):</p>' + source + '<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' + rows + '</table><p style="color:#666;font-size:12px">' + (saved ? 'Logged in the "Golive website leads" Google Sheet, row ' + rowNum + '. Set its Status when you have replied.' : '') + '</p>' };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) mail.replyTo = email;
    MailApp.sendEmail(mail);
    mailed = true;
  } catch (err) {
    console.error('mail: ' + err);
  }
  if (saved) { try { setCell_('Leads', rowNum, 'Alert email', mailed ? 'sent' : 'FAILED - check this lead'); } catch (x) {} }

  if (mailed && props_().getProperty('SEND_CONFIRMATION') === 'yes') confirm_(values);

  if (!saved && !mailed) return json_({ success: false, error: 'not stored' }); // the site retries and keeps it on the device
  return json_({ success: true, ref: values.lead_ref });
}

/** Short confirmation to the visitor. Off unless the script property SEND_CONFIRMATION is "yes" (needs director approval). */
function confirm_(v) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.Email)) return;
  try {
    var when = v['Requested time (EAT)'];
    var body = 'Hello ' + (v.Name || '') + ',\n\n' +
      (when ? 'Thank you for requesting a website planning call for ' + when + '. We will confirm the time with a calendar invite within one working day.\n\n'
            : 'Thank you for your message. Our team will reply within one working day.\n\n') +
      (v.lead_ref ? 'Your reference: ' + v.lead_ref + '\n\n' : '') +
      'If anything is urgent, reply to this email or WhatsApp us on +254 720 975 909.\n\nGolive Interactive\nhttps://golive.co.ke';
    MailApp.sendEmail({ to: v.Email, subject: when ? 'Your Golive planning call request' : 'We have your message - Golive', body: body, name: 'Golive Interactive', replyTo: TO });
  } catch (err) { console.error('confirmation: ' + err); }
}

/** Morning check (daily, 8 AM Nairobi): any lead older than 4 hours with no Status is emailed to the directors. */
function dailyLeadCheck() {
  var t = tab_('Leads', COLUMNS);
  var last = t.sheet.getLastRow();
  if (last < 2) return;
  var data = t.sheet.getRange(2, 1, last - 1, t.cols.length).getValues();
  var c = function (n) { return t.cols.indexOf(n); };
  var cutoff = Date.now() - 4 * 3600000;
  var open = data.map(function (r, i) { return { r: r, row: i + 2 }; }).filter(function (x) {
    var when = x.r[c('Received')];
    return when instanceof Date && when.getTime() < cutoff && !String(x.r[c('Status')]).trim() && !/^test/i.test(String(x.r[c('Name')]));
  });
  if (!open.length) return;
  var lines = open.map(function (x) {
    return '<li>Row ' + x.row + ': ' + esc_(x.r[c('Name')]) + ', ' + esc_(x.r[c('Organisation')]) + ' (' + esc_(x.r[c('Form')]) + ', ' +
      Utilities.formatDate(x.r[c('Received')], 'Africa/Nairobi', 'd MMM HH:mm') + ' EAT' + (x.r[c('Ad click')] ? ', from ' + esc_(x.r[c('Ad click')]) : '') + ')</li>';
  }).join('');
  MailApp.sendEmail({ to: TO, cc: CC, name: 'Golive website', subject: '[Golive leads] ' + open.length + ' lead(s) still without a reply status',
    htmlBody: '<p>These website leads have no Status in the "Golive website leads" Sheet yet:</p><ul>' + lines + '</ul><p><a href="' + book_().getUrl() + '">Open the Sheet</a> and set Status (for example Replied, Call booked, Not a fit) once handled.</p>' });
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

/** Run once after deploying: adds the new columns and the two triggers. */
function setup() {
  tab_('Leads', COLUMNS);
  tab_(SPAM_TAB, COLUMNS);
  MailApp.getRemainingDailyQuota();
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (['dailyLeadCheck', 'syncCalendarBookings'].indexOf(t.getHandlerFunction()) > -1) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('dailyLeadCheck').timeBased().everyDays(1).atHour(8).inTimezone('Africa/Nairobi').create();
  ScriptApp.newTrigger('syncCalendarBookings').timeBased().everyHours(1).create();
}

/** Test from the editor: saves a lead named "TEST" and emails the team. Delete the row afterwards. */
function testLead() {
  var res = doPost({ parameter: { _form: 'test', _subject: '[Golive lead] TEST - please ignore', _sid: 'TEST-' + Date.now(), Name: 'TEST lead', Organisation: 'Golive test', Email: TO, Message: 'Test from the Apps Script editor', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'test', gclid: 'TEST-GCLID', landing_page: '/ngo', lead_ref: 'GL-TEST' } });
  console.log(res.getContent());
}
