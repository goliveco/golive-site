/*
 * Golive conversion tracking (first-party, no personal data).
 *
 * Events pushed to window.dataLayer (GA4 / GTM can pick them up once consent allows):
 *   cta_click          { cta }                     any element with data-cta
 *   form_start         { form, lead_ref }          first interaction with the discovery form
 *   enquiry_submitted  { form, lead_ref, ...utm }  the form provider accepted the enquiry (HTTP 2xx)
 *   lead_send_failed   { form }                    a lead could not be delivered after retries (kept in the outbox)
 *   lead_recovered     { form }                    a lead from the outbox was delivered on a later page view
 *   planning_call_booked { form, lead_ref, page }  the booking card sent a planning call request (GA4 key event;
 *                      also the Google Ads conversion when PUBLIC_GADS_CONVERSION is set, and Meta "Schedule"
 *                      when the visitor allowed Marketing cookies)
 * Booking confirmation and qualification happen outside the site (calendar / CRM) and are
 * not recorded here. See README "Booking path and events".
 *
 * Campaign source: utm_*, Google Ads click ids (gclid/gbraid/wbraid) and the first landing page are kept in sessionStorage for the visit
 * and sent with the enquiry as hidden fields, together with a lead reference, so the
 * enquiry can be matched to its source in the inbox or CRM. If the visitor allowed Marketing cookies, they are also
 * kept in localStorage for 30 days, so an ad click still counts when the visitor comes back later to enquire.
 *
 * Lead delivery (golive.sendLead): every form posts through here. Each send carries a submission id (_sid) so the lead
 * endpoint can drop duplicates. A send that fails is retried twice; if it still fails, the lead is kept in an outbox
 * on the visitor's device (localStorage, at most 7 days) and sent again on their next page view and when they
 * leave the page (sendBeacon). The form then shows email and WhatsApp fallbacks as well.
 */
(function () {
  var w = window;
  w.dataLayer = w.dataLayer || [];
  var KEY = 'golive_attr';
  var KEEP_DAYS = 30; // ad click ids are kept this long, and only with Marketing consent
  function marketingOk() { try { return !!(JSON.parse(localStorage.getItem('golive-consent') || 'null') || {}).marketing; } catch (e) { return false; } }
  var store = {
    get: function () {
      try {
        var v = JSON.parse(sessionStorage.getItem(KEY) || 'null');
        if (v) return v;
        var l = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (l && marketingOk() && Date.now() - (l._saved || 0) < KEEP_DAYS * 86400000) { delete l._saved; return l; }
      } catch (e) {}
      return null;
    },
    set: function (v) {
      try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
      try {
        if (marketingOk()) localStorage.setItem(KEY, JSON.stringify(Object.assign({ _saved: Date.now() }, v)));
        else localStorage.removeItem(KEY);
      } catch (e) {}
    },
  };

  var attr = store.get();
  var q = new URLSearchParams(location.search);
  var utm = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid'].forEach(function (k) {
    if (q.get(k)) utm[k] = q.get(k).slice(0, 100);
  });
  if (!attr || Object.keys(utm).length) {
    var ref = (attr && attr.lead_ref) || 'GL-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    attr = Object.assign({ lead_ref: ref, landing_page: location.pathname, referrer: document.referrer ? new URL(document.referrer).hostname : '' }, attr || {}, utm);
    store.set(attr);
  }

  var sent = {};
  function track(event, data, onceKey) {
    if (onceKey) { if (sent[onceKey]) return; sent[onceKey] = true; }
    w.dataLayer.push(Object.assign({ event: event }, data || {}));
    // Also send to GA4 via gtag. Nothing leaves the page until analytics consent loads gtag.js.
    if (typeof w.gtag === 'function') w.gtag('event', event, data || {});
    // A planning call request that the booking card sent successfully counts as "Planning call booked":
    // a GA4 event (marked as a key event in GA4) and, when configured, the Google Ads conversion.
    // lead_ref is the transaction_id so Google Ads counts each booking once.
    if (event === 'enquiry_submitted' && data && data.form === 'planning_call') {
      var ref = data.lead_ref || '';
      track('planning_call_booked', { form: 'planning_call', lead_ref: ref, page: location.pathname }, 'booked-' + ref);
      if (w.GL_ADS_CONVERSION && typeof w.gtag === 'function') {
        w.gtag('event', 'conversion', { send_to: w.GL_ADS_CONVERSION, transaction_id: ref });
      }
      // Meta Pixel "Schedule" (only present if the visitor allowed Marketing cookies). eventID lets Meta
      // deduplicate against a future Conversions API event for the same booking.
      if (typeof w.fbq === 'function') w.fbq('track', 'Schedule', { content_name: 'Planning call' }, { eventID: ref });
    }
    // A chat message or contact form that reached us counts as "Website enquiry" when PUBLIC_GADS_ENQUIRY_CONVERSION is set.
    if ((event === 'enquiry_submitted' && data && data.form !== 'planning_call') || event === 'chat_message_sent') {
      if (w.GL_ADS_ENQUIRY && typeof w.gtag === 'function') {
        w.gtag('event', 'conversion', { send_to: w.GL_ADS_ENQUIRY, transaction_id: (attr && attr.lead_ref || '') + '-' + ((data && data.form) || 'chat') });
      }
    }
  }

  // ---- Lead delivery with retry and an on-device outbox -------------------------------------------------
  var OUTBOX = 'golive_outbox';
  var OUTBOX_DAYS = 7;
  function readBox() { try { return JSON.parse(localStorage.getItem(OUTBOX) || '[]') || []; } catch (e) { return []; } }
  function writeBox(a) {
    try {
      a = a.filter(function (x) { return Date.now() - x.at < OUTBOX_DAYS * 86400000; }).slice(-10);
      if (a.length) localStorage.setItem(OUTBOX, JSON.stringify(a)); else localStorage.removeItem(OUTBOX);
    } catch (e) {}
  }
  function sid() { return 'S-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase(); }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  // One POST as a simple form-encoded request (CORS-safe for Google Apps Script). Resolves only on { success: true }.
  var post = function (url, fields, ms) {
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, ms) : 0;
    var done = function () { if (timer) clearTimeout(timer); };
    return fetch(url, { method: 'POST', body: new URLSearchParams(fields), signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (b) {
          done();
          if (!r.ok || !b || b.success !== true) throw new Error('lead endpoint said ' + r.status);
          return b;
        });
      }, function (e) { done(); throw e; });
  };

  /** Send a lead: up to 3 tries (10 s each). On final failure, keep it in the outbox and reject. */
  function sendLead(url, fields) {
    fields = Object.assign({}, fields);
    if (!fields._sid) fields._sid = sid();
    var gaps = [0, 1500, 4000];
    function attempt(i) {
      return wait(gaps[i]).then(function () { return post(url, fields, 10000); }).catch(function (e) {
        if (i + 1 < gaps.length) return attempt(i + 1);
        var box = readBox().filter(function (x) { return x.fields._sid !== fields._sid; });
        box.push({ url: url, fields: fields, at: Date.now() });
        writeBox(box);
        track('lead_send_failed', { form: fields._form || '' });
        throw e;
      });
    }
    return attempt(0);
  }

  // Try the outbox again: on every page view, and as a beacon when the visitor leaves the page.
  function flush() {
    var box = readBox();
    if (!box.length) return;
    box.forEach(function (item) {
      var fields = Object.assign({}, item.fields, { _retry: 'outbox' });
      post(item.url, fields, 10000).then(function () {
        writeBox(readBox().filter(function (x) { return x.fields._sid !== item.fields._sid; }));
        track('lead_recovered', { form: item.fields._form || '' });
      }, function () { /* stays in the outbox */ });
    });
  }
  setTimeout(flush, 1500);
  w.addEventListener('pagehide', function () {
    if (!navigator.sendBeacon) return;
    readBox().forEach(function (item) {
      try { navigator.sendBeacon(item.url, new URLSearchParams(Object.assign({}, item.fields, { _retry: 'beacon' }))); } catch (e) {}
    });
  });
  // When Marketing consent is given later in the visit, keep the ad click for return visits.
  document.addEventListener('golive:consent', function () { store.set(attr); });

  w.golive = { attribution: function () { return Object.assign({}, attr); }, track: track, sendLead: sendLead };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cta]');
    if (el) track('cta_click', { cta: el.getAttribute('data-cta') });
  });
})();
