/*
 * Golive conversion tracking (first-party, no personal data).
 *
 * Events pushed to window.dataLayer (GA4 / GTM can pick them up once consent allows):
 *   cta_click          { cta }                     any element with data-cta
 *   form_start         { form, lead_ref }          first interaction with the discovery form
 *   enquiry_submitted  { form, lead_ref, ...utm }  the form provider accepted the enquiry (HTTP 2xx)
 *   planning_call_booked { form, lead_ref, page }  the booking card sent a planning call request (GA4 key event;
 *                      also the Google Ads conversion when PUBLIC_GADS_CONVERSION is set, and Meta "Schedule"
 *                      when the visitor allowed Marketing cookies)
 * Booking confirmation and qualification happen outside the site (calendar / CRM) and are
 * not recorded here. See README "Booking path and events".
 *
 * Campaign source: utm_*, Google Ads click ids (gclid/gbraid/wbraid) and the first landing page are kept in sessionStorage for the visit
 * and sent with the enquiry as hidden fields, together with a lead reference, so the
 * enquiry can be matched to its source in the inbox or CRM.
 */
(function () {
  var w = window;
  w.dataLayer = w.dataLayer || [];
  var KEY = 'golive_attr';
  var store = {
    get: function () { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } },
    set: function (v) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} },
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
  }

  w.golive = { attribution: function () { return Object.assign({}, attr); }, track: track };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cta]');
    if (el) track('cta_click', { cta: el.getAttribute('data-cta') });
  });
})();
