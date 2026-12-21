/**
 * Editable content for the new-site preview under /lab.
 * status 'approved' = taken from the live, approved Golive pages. status 'draft' = written for this preview and
 * awaiting director approval. Draft tags show in previews only (see LabShell: showDrafts).
 */
export type Status = 'approved' | 'draft';

export const brand = { name: 'Golive Interactive', line: 'Turn interest into action', logo: '/brand/lab/golive-logo-black.png', logoW: 877, logoH: 230, icon: '/brand/lab/golive-icon-32.png', iconTouch: '/brand/lab/golive-icon-180.png' };
// Logo supplied by the director on 22 Dec 2026 (black spark and wordmark, no "interactive" line), used as supplied and only cropped.
// A vector (SVG) master of this version is still needed; the PNG is 877 px wide.

export const nav = {
  cta: { label: 'Get a website review', short: 'Get a review', href: '#review' },
  // Each drop-down item: icon (drawn in LabShell), title, and the line shown in the preview beside the list.
  // Names as the director asked for on 22 Dec 2026, in this order. `draftOnly` items and their sections are hidden in production.
  items: [
    { label: 'What we build', href: '#build', children: [
      { href: '#website', icon: 'site', t: 'Your new website', d: 'Service pages that show finished work and ask for the enquiry.' },
      { href: '#search', icon: 'pin', t: 'Local search', d: 'Found on Google and in AI answers for the work you want.' },
      { href: '#enquiry-form', icon: 'form', t: 'Website enquiry form', d: 'Customers show what they need, when, and how to reach them.' },
      { href: '#response', icon: 'bell', t: 'Lead response', d: 'Every enquiry acknowledged and your team notified.' },
      { href: '#quotation', icon: 'quote', t: 'Interactive quotes', d: 'One link in KSh with extras the customer can add or remove.' },
      { href: '#follow-up', icon: 'loop', t: 'Automatic follow-ups', d: 'Polite reminders that stop as soon as the customer accepts.' },
    ] },
    { label: 'Working together', href: '#included', children: [
      { href: '#included', icon: 'grid', t: 'What’s included', d: 'The whole package on one list.' },
      { href: '#monthly', icon: 'cal', t: 'Monthly work', d: 'What we do for you after launch.' },
      { href: '#journey', icon: 'chart', t: 'The Outcome', d: 'How an enquiry becomes an accepted quotation.' },
      { href: '#reviews', icon: 'talk', t: 'Client reviews', d: 'What clients say about working with Golive.' },
      { href: '#start', icon: 'flag', t: 'Getting started', d: 'From the website review to launch.' },
      { href: '#guarantees', icon: 'check', t: 'Our guarantees', d: 'To be confirmed by the directors.', draftOnly: true },
    ] },
    { label: 'Client results', href: '#results', icon: 'find' },
    { label: 'FAQ', href: '#faqs', icon: 'chat' },
  ],
};

export const hero = {
  status: 'draft' as Status,
  // Two short lines: what you get, then what it leads to. No outcome timeframe: none is approved.
  h1: ['A website that wins the enquiry.', 'Quotations that get accepted.'],
  // Lead as parts so two service words can link to their sections.
  lead: [
    { t: 'For Kenyan service businesses. We build your ' }, { t: 'website', href: '#website' },
    { t: ' to turn local searches into enquiries, acknowledge each one, and follow up your ' }, { t: 'quotations', href: '#quotation' },
    { t: ' until the customer decides.' },
  ],
  // Assurance line. NOT a guarantee: Golive has no approved guarantee, fee waiver or results promise.
  // The wording comes from the approved build-time answer on the live Platforms page.
  assurance: { strong: 'We agree the dates in writing', rest: ' before we start.' },
  secondary: { label: 'See what is included', href: '#included' },
  // From the same approved answer; applying it to this package is an assumption until the directors confirm.
  note: { strong: 'First live part within 14 days', rest: 'of sign-off' },
};

/** Fictional business used in every demonstration. "Mfano" is Swahili for "example". Not a client. */
export const demoBiz = { name: 'Mfano Interiors', place: 'Nairobi', customer: 'Wanjiru K.', note: 'Fictional business and customer, for demonstration only.' };

export const parts = [
  { id: 'website', short: 'Service pages that show finished work and ask for the enquiry.', k: 'Your new website', demo: 'website', status: 'draft' as Status,
    h: ['Show the work.', 'Then ask for the enquiry.'],
    d: 'Each service page puts a finished project, what the customer said and a clear enquiry action side by side. A visitor who likes what they see can ask straight away.' },
  { id: 'search', short: 'Google Business Profile, service and area pages, and answers for AI search.', k: 'Local search', demo: 'search', status: 'draft' as Status,
    h: ['Be found for the work', 'you want more of.'],
    d: 'We set up your Google Business Profile and build pages for the services and areas you cover. We also answer the questions buyers ask before they enquire, so AI search tools can find and quote you.' },
  { id: 'enquiry-form', short: 'A visual form for the service, requirements, timing and contact details.', k: 'Website enquiry form', demo: 'enquiry', status: 'draft' as Status,
    h: ['Let customers show you', 'what they need.'],
    d: 'A visual form asks for the service, the requirements, the timing and how to reach them. You start the conversation already knowing what the job is.' },
  { id: 'response', short: 'An acknowledgement to the customer and a notification to your team.', k: 'Lead response', demo: 'response', status: 'draft' as Status,
    h: ['Acknowledge every enquiry,', 'even when you are on site.'],
    d: 'Each enquiry is captured, the customer gets an acknowledgement and your team gets a notification with the details. Nothing waits unseen in an inbox.' },
  { id: 'quotation', short: 'One link in KSh with extras the customer can add or remove.', k: 'Interactive quotes', demo: 'quote', status: 'draft' as Status,
    h: ['Quote once.', 'Let the customer choose the extras.'],
    d: 'You send one link. The customer sees the scope in KSh, adds or removes extras, watches the total update and accepts on their phone. You set the prices.' },
  { id: 'follow-up', short: 'Polite reminders that stop as soon as the customer accepts.', k: 'Automatic follow-ups', demo: 'followup', status: 'draft' as Status,
    h: ['Follow up every', 'open quotation.'],
    d: 'If a customer has not answered, a polite reminder goes out on the schedule you set. As soon as they accept, the remaining reminders are cancelled.' },
];

export const quote = {
  ref: 'Q-0001', title: 'Office fit-out, 50 to 150 m²', base: { label: 'Fit-out as scoped', price: 480000 },
  extras: [
    { id: 'desk', label: 'Reception desk', price: 65000, on: false },
    { id: 'glass', label: 'Glass partition', price: 120000, on: true },
    { id: 'cable', label: 'Cable management', price: 28000, on: false },
  ],
  note: 'Illustrative prices in KSh for a fictional business. No payment is taken.',
};

export const enquiry = {
  stages: [
    { key: 'service', q: 'Which service do you need?', options: ['Office fit-out', 'Fitted kitchen', 'Wardrobes'] },
    { key: 'size', q: 'How large is the space?', options: ['Up to 50 m²', '50 to 150 m²', 'Over 150 m²'] },
    { key: 'timing', q: 'When do you need it?', options: ['This month', 'In 1 to 3 months', 'Just planning'] },
  ],
};

export const followup = {
  steps: [
    { day: 0, label: 'Quotation sent', kind: 'sent' },
    { day: 0, label: 'Awaiting response', kind: 'waiting' },
    { day: 2, label: 'Reminder 1', kind: 'reminder' },
    { day: 5, label: 'Reminder 2', kind: 'reminder' },
  ],
  lastDay: 6,
};

export const included = {
  status: 'draft' as Status,
  h: ['One package.', 'Six parts that work together.'],
  d: 'Website development, local search, a smart enquiry form, lead response, interactive quotations and automatic follow-up, set up and run as one system.',
};

export const monthly = {
  status: 'draft' as Status,
  h: ['After launch,', 'the work carries on.'],
  d: 'Each month we keep the system working and tell you plainly what it produced.',
  items: [
    { t: 'New projects published', d: 'Send us photos of finished work. We add them to your website and your Google profile.' },
    { t: 'Search checked', d: 'We check how visible you are on Google and AI search, and fix what has slipped.' },
    { t: 'Kept working and secure', d: 'Updates, backups, forms, quotations and reminders are checked and maintained.' },
    { t: 'A report in plain words', d: 'Where enquiries came from, which became quotations, and what we suggest next.' },
  ],
};

export const journey = {
  status: 'draft' as Status,
  h: ['From first search', 'to accepted quotation.'],
  d: 'Every stage hands the customer to the next one, so nobody is left waiting.',
  stages: [
    { t: 'Found', d: 'A buyer searches and finds your service page.' },
    { t: 'Enquiry', d: 'They tell you what they need on the enquiry form.' },
    { t: 'Acknowledged', d: 'They get a reply. Your team gets the details.' },
    { t: 'Quoted', d: 'You send one quotation link with extras.' },
    { t: 'Followed up', d: 'Reminders go out while the quotation is open.' },
    { t: 'Accepted', d: 'They accept. The reminders stop.' },
  ],
};

/** Approved client results (confirmed by the director, 18 Dec 2026). Measured Sep 2025 to Sep 2026. */
export const results = {
  status: 'approved' as Status,
  h: ['Results clients', 'can point to.'],
  d: 'Every number is approved by the client and measured from September 2025 to September 2026.',
  note: 'These come from Golive’s existing client work, before this package was offered.',
  items: [
    { n: 73, tag: 'Leads', who: 'AFEX Hub · 115 leads' },
    { n: 74, tag: 'Bookings', who: 'Ankole Grill' },
    { n: 54, tag: 'Donations', who: 'Lanterns for Light' },
    { n: 23, tag: 'Leads', who: 'eBee shop' },
    { n: 23, tag: 'Lead submissions', who: 'Dynamic' },
    { n: 17, tag: 'Bookings', who: 'Crestview Daycare' },
  ],
};

export const start = {
  status: 'draft' as Status,
  h: ['Getting started', 'is three steps.'],
  d: 'We agree the scope and dates in writing before any work begins.',
  steps: [
    { k: 'Website review', d: 'A director looks at your website, your Google profile and how enquiries reach you today, then tells you what to fix first.' },
    { k: 'Set-up', d: 'You share your services, the areas you cover, your prices and photos of finished work. We build the website, forms, quotations and follow-ups.' },
    { k: 'Launch and handover', d: 'We test every form, quotation and reminder, then walk your team through a first enquiry from notification to quotation.' },
  ],
};

export const faqs: { q: string; a: string; status: Status }[] = [
  { status: 'draft', q: 'Who is this for?', a: 'Kenyan service businesses that win work through enquiries and quotations, and that have room to take on more.' },
  { status: 'approved', q: 'Do we own the website?', a: 'Yes. The domain, code, content, CRM and accounts are set up in your organisation’s name and handed over at launch.' },
  { status: 'draft', q: 'Who sets the prices on our quotations?', a: 'You do. We build your quotation template with your services, extras and prices, and update it when they change.' },
  { status: 'draft', q: 'Does the quotation take payment?', a: 'Not by default. The customer accepts the quotation online, and you invoice and collect payment in your usual way.' },
  { status: 'draft', q: 'What happens when a customer accepts?', a: 'You are notified, the quotation is marked accepted and any reminders still pending are cancelled.' },
  { status: 'approved', q: 'What is in the monthly report?', a: 'A short health report you can read in five minutes: what we checked and fixed, how visible you are on Google and AI search, and what we suggest next. Every quarter we review it with you.' },
];

/** DRAFT six-step qualification form. Replace with the directors' approved steps when supplied. */
export const review = {
  status: 'draft' as Status,
  title: 'Get a website review',
  intro: 'Six short questions, then choose a time with a director.',
  // icons: one per option, names from components/lab/icons.ts
  steps: [
    { key: 'sells', type: 'choice', q: 'What kind of service do you sell?', options: ['Construction and fit-out', 'Home and property services', 'Professional services', 'Events and hospitality', 'Something else'], icons: ['tools', 'home', 'case', 'star', 'dots'] },
    { key: 'channel', type: 'choice', q: 'How do most enquiries reach you today?', options: ['Website form', 'WhatsApp', 'Phone calls', 'Referrals', 'Social media'], icons: ['form', 'chat', 'phone', 'people', 'share'] },
    { key: 'followup', type: 'choice', q: 'What happens after you send a quotation?', options: ['We follow up every one', 'We follow up when we remember', 'We wait for the customer to reply'], icons: ['check', 'clock', 'wait'] },
    { key: 'site', type: 'choice', q: 'Do you have a website today?', options: ['Yes, and we want to keep it', 'Yes, and we want to replace it', 'Not yet'], icons: ['check', 'loop', 'plus'] },
    { key: 'contact', type: 'contact', q: 'Who should a director speak to?' },
    { key: 'time', type: 'schedule', q: 'Choose a time for your review' },
  ],
  summaryLabels: { sells: 'Service', channel: 'Enquiries arrive by', followup: 'After a quotation', site: 'Website', name: 'Name', business: 'Business', email: 'Email', phone: 'Phone' },
};

export const closing = { h: ['Turn interest', 'into action.'], d: 'Answer six short questions, then choose a time for a website review with a director. Times are in East Africa Time.' };

// Placeholder only. Golive has no approved guarantee: nothing here may be published until the directors approve the wording
// (and it has had legal review). The section and its menu item show in previews only.
export const guarantees = {
  status: 'draft' as Status,
  h: ['Our', 'guarantees.'],
  needs: ['What Golive guarantees, in one sentence each', 'The conditions a client must meet', 'What Golive does if a guarantee is not met', 'Director approval and legal review of the wording'],
};
