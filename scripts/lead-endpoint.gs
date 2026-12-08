/**
 * Golive website lead endpoint (Google Apps Script web app, owned by info@golive.co.ke).
 * Every form on golive.co.ke posts here. Each lead is:
 *   1. added as a row to the "Golive website leads" Google Sheet, and
 *   2. emailed to info@golive.co.ke, cc Patricia and Lincoln, with Reply-To set to the visitor.
 * Deploy: Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 */
var TO = 'info@golive.co.ke';
var CC = 'patricia.warui@golive.co.ke,lincoln.kamwaro@golive.co.ke';
var COLUMNS = ['Received', 'Form', 'Name', 'Organisation', 'Email', 'Phone', 'Website', 'Sector', 'Requested time (EAT)', 'Message', 'Language', 'Page', 'lead_ref', 'utm_source', 'utm_medium', 'utm_campaign', 'referrer', 'All fields'];

function setup() {
  sheet_();
  MailApp.getRemainingDailyQuota();
}

function sheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('LEAD_SHEET_ID');
  var ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Golive website leads');
    props.setProperty('LEAD_SHEET_ID', ss.getId());
    var s = ss.getSheets()[0];
    s.setName('Leads');
    s.appendRow(COLUMNS);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return ss.getSheetByName('Leads');
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return json_({ ok: true, service: 'Golive lead endpoint' });
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p._honey) return json_({ success: true });
  var pick = function (k) { return String(p[k] || p[k.toLowerCase()] || '').slice(0, 5000); };
  var message = pick('Message') || pick('What they need') || pick('What do you need?');
  var form = pick('_form') || 'website';
  var subject = pick('_subject') || '[Golive lead] Website enquiry';
  var fields = {};
  Object.keys(p).forEach(function (k) { if (k.charAt(0) !== '_') fields[k] = String(p[k]).slice(0, 5000); });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    sheet_().appendRow([new Date(), form, pick('Name'), pick('Organisation'), pick('Email'), pick('Phone'), pick('Website'), pick('Sector') || pick('Need'), pick('Requested time (EAT)'), message, pick('Language'), pick('landing_page') || pick('Page'), pick('lead_ref'), pick('utm_source'), pick('utm_medium'), pick('utm_campaign'), pick('referrer'), JSON.stringify(fields)]);
  } finally {
    lock.releaseLock();
  }

  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rows = Object.keys(fields).filter(function (k) { return fields[k]; }).map(function (k) {
    return '<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:bold">' + esc(k) + '</td><td style="padding:6px 12px;border:1px solid #ddd">' + esc(fields[k]).replace(/\n/g, '<br>') + '</td></tr>';
  }).join('');
  var mail = { to: TO, cc: CC, subject: subject.slice(0, 250), htmlBody: '<p>New lead from golive.co.ke (' + esc(form) + ' form):</p><table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' + rows + '</table><p style="color:#666;font-size:12px">Also logged in the "Golive website leads" Google Sheet.</p>', name: 'Golive website' };
  var reply = pick('Email');
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply)) mail.replyTo = reply;
  MailApp.sendEmail(mail);
  return json_({ success: true });
}
