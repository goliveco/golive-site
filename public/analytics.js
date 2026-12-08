/*
 * Golive conversion tracking (first-party, no personal data).
 *
 * Events pushed to window.dataLayer (GA4 / GTM can pick them up once consent allows):
 *   cta_click          { cta }                     any element with data-cta
 *   form_start         { form, lead_ref }          first interaction with the discovery form
 *   enquiry_submitted  { form, lead_ref, ...utm }  the form provider accepted the enquiry (HTTP 2xx)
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
  }

  w.golive = { attribution: function () { return Object.assign({}, attr); }, track: track };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cta]');
    if (el) track('cta_click', { cta: el.getAttribute('data-cta') });
  });
})();
