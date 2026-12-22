/**
 * Editable content for the new-site preview under /lab (director's brief of 22 Dec 2026).
 * status 'approved' = supplied in the brief or taken from the live, approved Golive pages.
 * status 'draft'    = written for this preview and still needing director approval. Draft tags show in previews only.
 * Every demonstration uses fictional businesses and illustrative figures, and sends, stores and charges nothing.
 */
export type Status = 'approved' | 'draft';

export const brand = { name: 'Golive Interactive', line: 'Turn interest into action', logo: '/brand/lab/golive-logo-black.png', logoW: 877, logoH: 230, icon: '/brand/lab/golive-icon-32.png', iconTouch: '/brand/lab/golive-icon-180.png' };
// Logo supplied by the director on 22 Dec 2026 (black spark and wordmark, no "interactive" line), used as supplied and only cropped.
// Vector (SVG) and white masters of this version are still needed.

/** The six approved service names. Do not add a seventh: measurement and reporting run through all six. */
export const nav = {
  cta: { label: 'See if you fit', short: 'See if you fit', href: '#review' },
  items: [
    { label: 'What we build', href: '#build', children: [
      { href: '#website', icon: 'site', t: 'Your website', d: 'Pages that help visitors understand, trust and enquire.' },
      { href: '#search', icon: 'pin', t: 'Local search', d: 'Be there when customers are looking.' },
      { href: '#enquiry-form', icon: 'form', t: 'Smart enquiry forms', d: 'Better questions, so you get better enquiries.' },
      { href: '#response', icon: 'bell', t: 'Lead response', d: 'An acknowledgement for the customer and an alert for your team.' },
      { href: '#tools', icon: 'quote', t: 'Interactive tools', d: 'Calculators and estimators that help customers decide.' },
      { href: '#follow-up', icon: 'loop', t: 'Automatic follow-ups', d: 'Stay in touch until the next step, then stop.' },
    ] },
    { label: 'Working together', href: '#included', children: [
      { href: '#included', icon: 'grid', t: 'What’s included', d: 'Six services that work as one system.' },
      { href: '#monthly', icon: 'cal', t: 'Monthly work', d: 'What we do for you after launch.' },
      { href: '#outcome', icon: 'chart', t: 'The outcome', d: 'Know what happens after someone finds you.' },
      { href: '#reviews', icon: 'talk', t: 'Client reviews', d: 'What clients say about working with Golive.' },
      { href: '#start', icon: 'flag', t: 'Getting started', d: 'Four steps, starting with a conversation.' },
      { href: '#guarantees', icon: 'check', t: 'Our guarantees', d: 'What we commit to in writing.' },
    ] },
    { label: 'Client results', href: '#results', icon: 'find' },
    { label: 'FAQs', href: '#faqs', icon: 'chat' },
  ],
};

export const hero = {
  // Headline chosen 22 Dec 2026 (director: "We can commit to the 90 Days"). Draft until the written terms of the 90-day commitment are approved.
  status: 'draft' as Status,
  eyebrow: '', // removed at the director's request, 22 Dec 2026. The brand promise stays in the footer and share card.
  h1: ['Get found.', 'Win more customers.'], // the director's own supporting line from the 22 Dec brief
  sub: '',
  // Body from the director's 22 Dec 2026 brief, in Golive's own words. The two linked words point to their sections.
  leadHtml: 'We build and manage <a href="#website">websites</a> that help customers find your business, make enquiries and take the next step. From the first search to the final <a href="#follow-up">follow-up</a>, we help you turn more opportunities into business.',
  primary: { label: 'See if you fit', href: '#review' },
  secondary: { label: 'See what’s included', href: '#included' },
  // DRAFT, preview only (director's request, 22 Dec 2026). Not rendered in production builds until the written terms
  // are approved by the directors and reviewed by a lawyer. See `commitmentTerms` below.
  commitment: { text: 'Our 90-day commitment: if you qualify and your enquiries have not grown by then, we pause our monthly fee until they do.', link: { label: 'See terms', href: '#commitment-terms' } },
  note: { b: 'Launch in 5 working days', small: 'after we receive your content' },
  // The enquiry journey shown under the hero. One stage lights up at a time.
  journey: ['Finds your business', 'Explores a service', 'Gets an estimate', 'Sends an enquiry', 'Gets an acknowledgement', 'Your team is alerted', 'Consultation booked'],
};

/** Who it is for, said through the commercial problem. No industry directory on the main site (director's decision). */
// Placeholder for the 90-day commitment's terms. Nothing here is a term yet: it lists what must be decided.
export const commitmentTerms = {
  h: 'Terms of the 90-day commitment',
  d: 'These terms are not written yet. Before this commitment is published, the directors need to decide and sign off:',
  needs: [
    'Who qualifies: the criteria a business must meet, and what it must supply and by when.',
    'The baseline: which enquiries are counted, from which sources, over which period before we start.',
    'How "up" is measured: the figure compared, the tool it comes from and who confirms it.',
    'What is waived: which monthly fee, from which date, and what still has to be paid (third-party and advertising costs).',
    'What "launch in 5 working days" covers, and what content we need first.',
    'Sign-off by both directors, and review by a lawyer.',
  ],
};

export const audience = {
  status: 'approved' as Status,
  h: ['Built for businesses', 'that grow through enquiries.'],
  d: 'We work with established businesses and organisations that rely on enquiries, appointments, applications, quotations and bookings. Whether your customer is choosing a service, asking for a price or booking a consultation, we make the next step easier to take.',
  logosNote: 'Organisations Golive has worked with.',
};

/** Fictional businesses used in the demonstrations. "Mfano" is Swahili for "example". None is a client. */
export const demoBiz = { safari: 'Mfano Safaris', dental: 'Mfano Dental', customer: 'Wanjiru K.', staff: 'Achieng', note: 'Fictional business, people and figures.' };

export const parts = [
  { id: 'website', k: 'Your website', demo: 'website', status: 'approved' as Status, outcome: 'More qualified website enquiries.',
    h: ['Give visitors', 'a reason to enquire.'],
    d: 'Most visitors arrive with a question: can you help me, and can I trust you? We plan the journey, write the pages and build the site so the answer is clear and the next step is one tap away.',
    points: ['Strategy and customer journey planning', 'Design, development and conversion-focused copy', 'Service and location pages, built for mobile first', 'Customer reviews, clear calls to action and WhatsApp', 'Analytics and conversion tracking from day one'],
    short: 'Pages that help visitors understand you, trust you and enquire.', feeds: 'Gives every visitor a clear next step.' },
  { id: 'search', k: 'Local search', demo: 'search', status: 'approved' as Status, outcome: 'More relevant enquiries from organic search.',
    h: ['Be there when', 'customers are looking.'],
    d: 'Customers search for what they need and where they need it. We make sure your business shows up with the right page, the right details and answers to the questions they ask, including in AI search tools.',
    points: ['Google Business Profile optimisation and review management', 'Local keyword research and search engine optimisation', 'Service and location pages with structured data', 'Technical search improvements', 'Content that answers customer questions, ready for AI search'],
    short: 'Shows up when customers search for what you offer, where you offer it.', feeds: 'Brings the right visitors to your website.' },
  { id: 'enquiry-form', k: 'Smart enquiry forms', demo: 'enquiry', status: 'approved' as Status, outcome: 'Better-qualified enquiries and less administrative work.',
    h: ['Ask better questions.', 'Get better enquiries.'],
    d: 'A “contact us” box tells you almost nothing. A smart form asks one clear question at a time, adapts to the answers and hands your team an enquiry they can act on straight away.',
    points: ['Multi-step forms with conditional logic', 'Service, location and preferred dates', 'Budget where it helps the conversation', 'Contact preferences', 'CRM integration and routing to the right person'],
    short: 'Collects what your team needs to help, one clear question at a time.', feeds: 'Hands your team an enquiry they can act on.' },
  { id: 'response', k: 'Lead response', demo: 'response', status: 'approved' as Status, outcome: 'Fewer missed opportunities.',
    h: ['Respond while they', 'are still interested.'],
    d: 'Interest fades while an enquiry waits in an inbox. We acknowledge each one, alert the right person and record it in your CRM, so a member of your team can pick up the conversation.',
    points: ['WhatsApp, email and SMS acknowledgements', 'Internal alerts and lead assignment', 'CRM contact creation', 'Missed-call responses where supported', 'Response time tracking and handover to a person'],
    short: 'Acknowledges each enquiry and alerts the right person.', feeds: 'Keeps the customer warm until a person replies.' },
  { id: 'tools', k: 'Interactive tools', demo: 'tools', status: 'approved' as Status, outcome: 'Useful customer engagement and better-qualified sales opportunities.',
    h: ['Help customers', 'make a decision.'],
    d: 'Give customers a useful way to explore their options before they speak to your team. We build calculators, estimators, product selectors and booking tools that show them where they stand, then invite a better-informed enquiry.',
    points: ['Calculators and cost estimators', 'Product and service selectors', 'Booking tools', 'A useful result first, contact details second', 'Tested formulas, with assumptions shown'],
    short: 'Calculators and estimators that show customers where they stand.', feeds: 'Turns curiosity into an informed enquiry.' },
  { id: 'follow-up', k: 'Automatic follow-ups', demo: 'followup', status: 'approved' as Status, outcome: 'More opportunities progressing towards a decision.',
    h: ['Stay in touch', 'until the next step.'],
    d: 'Many customers mean to reply and never do. Planned follow-ups keep enquiries, quotations, appointments and applications moving, and stop the moment the customer acts or asks to opt out.',
    points: ['Enquiry, quotation and appointment reminders', 'Reminders for incomplete applications', 'Email, WhatsApp and SMS sequences', 'Feedback requests and staff reminders', 'Automatic stopping rules and opt-out handling'],
    short: 'Planned reminders that stop when the customer acts.', feeds: 'Moves open enquiries towards a decision.' },
];

/** Service 02 demonstration: four illustrative searches. Not real Google results. */
export const searches = [
  { q: 'Dentist in Westlands', biz: 'Mfano Dental', line: 'Dental clinic · Westlands, Nairobi', page: 'Dental check-ups and treatment in Westlands', snippet: 'See treatments, opening hours and how to book an appointment.', pin: [62, 38] },
  { q: 'International school in Karen', biz: 'Mfano International School', line: 'School · Karen, Nairobi', page: 'Admissions for the coming school year', snippet: 'Curriculum, fees guidance and how to book a school visit.', pin: [30, 62] },
  { q: 'Insurance broker in Nairobi', biz: 'Mfano Insurance Brokers', line: 'Insurance broker · Upper Hill, Nairobi', page: 'Compare cover for your business', snippet: 'Tell us what you need to insure and request a quotation.', pin: [50, 50] },
  { q: 'Safari company in Kenya', biz: 'Mfano Safaris', line: 'Tour operator · Nairobi', page: 'Plan a Kenya safari', snippet: 'Choose where and when you would like to travel, and get a plan.', pin: [70, 64] },
];

/** Service 03 demonstration: safari planning form. Runs in the browser only. */
export const safariForm = {
  steps: [
    { key: 'where', q: 'Where would you like to travel?', options: ['Maasai Mara', 'Amboseli', 'Samburu', 'Diani coast'] },
    { key: 'people', q: 'How many people are travelling?' },
    { key: 'when', q: 'When would you like to travel?', options: ['Jan to Mar', 'Apr to Jun', 'Jul to Sep', 'Oct to Dec', 'Not sure yet'] },
    { key: 'budget', q: 'What is your estimated budget per person?', options: ['Under KSh 150,000', 'KSh 150,000 to 300,000', 'KSh 300,000 to 600,000', 'Over KSh 600,000'] },
  ],
  defaults: { where: 'Maasai Mara', people: '2', when: 'Jul to Sep', budget: 'KSh 150,000 to 300,000' },
};

/** Service 05 demonstration: four calculators. Every starting figure is illustrative and can be changed. */
export const tools = [
  { id: 'loan', tab: 'Loan repayment', title: 'Loan repayment calculator', note: 'Illustrative estimate using equal monthly repayments on a reducing balance. Not a loan offer, approval or financial advice.',
    fields: [
      { f: 'amount', label: 'Loan amount', unit: 'KSh', value: 1000000, min: 10000, max: 50000000, step: 10000 },
      { f: 'rate', label: 'Interest rate a year', unit: '%', value: 14, min: 0, max: 40, step: 0.5 },
      { f: 'months', label: 'Repayment period', unit: 'months', value: 24, min: 1, max: 360, step: 1 },
    ],
    outs: [{ o: 'monthly', label: 'Estimated monthly repayment', main: true }, { o: 'interest', label: 'Estimated total interest' }, { o: 'total', label: 'Estimated total repayment' }] },
  { id: 'education', tab: 'Education cost', title: 'Education cost calculator', note: 'Illustrative starting figures in KSh, not fees quoted by any institution. Change them to match the course you are considering.',
    presets: { label: 'Destination', options: [
      { name: 'Kenya', tuition: 350000, accommodation: 180000, living: 35000 },
      { name: 'United Kingdom', tuition: 2800000, accommodation: 1200000, living: 160000 },
      { name: 'Canada', tuition: 2400000, accommodation: 1000000, living: 150000 },
      { name: 'Australia', tuition: 2900000, accommodation: 1300000, living: 170000 },
    ] },
    fields: [
      { f: 'tuition', label: 'Tuition a year', unit: 'KSh', value: 350000, min: 0, max: 20000000, step: 10000 },
      { f: 'accommodation', label: 'Accommodation a year', unit: 'KSh', value: 180000, min: 0, max: 10000000, step: 10000 },
      { f: 'living', label: 'Living expenses a month', unit: 'KSh', value: 35000, min: 0, max: 1000000, step: 1000 },
      { f: 'years', label: 'Study duration', unit: 'years', value: 3, min: 1, max: 8, step: 1 },
    ],
    outs: [{ o: 'annual', label: 'Estimated annual study budget', main: true }, { o: 'programme', label: 'Estimated full programme budget' }] },
  { id: 'safari', tab: 'Safari cost', title: 'Safari cost estimator', note: 'Illustrative rates per person per night for a fictional operator. Real prices depend on season, lodge and park fees.',
    selects: [
      { f: 'destination', label: 'Destination', options: [{ name: 'Maasai Mara', v: 12000 }, { name: 'Amboseli', v: 8000 }, { name: 'Samburu', v: 7000 }, { name: 'Tsavo', v: 5000 }] },
      { f: 'category', label: 'Accommodation', options: [{ name: 'Mid-range lodge', v: 18000 }, { name: 'Comfort lodge', v: 32000 }, { name: 'Luxury camp', v: 65000 }] },
    ],
    fields: [
      { f: 'guests', label: 'Number of guests', unit: 'guests', value: 2, min: 1, max: 20, step: 1 },
      { f: 'nights', label: 'Number of nights', unit: 'nights', value: 4, min: 1, max: 21, step: 1 },
    ],
    outs: [{ o: 'trip', label: 'Estimated trip cost', main: true }, { o: 'perPerson', label: 'Estimated cost per person' }] },
  { id: 'yield', tab: 'Rental yield', title: 'Property rental yield calculator', note: 'Illustrative calculation. Gross yield ignores costs; net yield takes off yearly operating expenses. Not investment advice.',
    fields: [
      { f: 'price', label: 'Property purchase price', unit: 'KSh', value: 12000000, min: 100000, max: 1000000000, step: 100000 },
      { f: 'rent', label: 'Monthly rental income', unit: 'KSh', value: 85000, min: 0, max: 10000000, step: 1000 },
      { f: 'expenses', label: 'Operating expenses a year', unit: 'KSh', value: 150000, min: 0, max: 50000000, step: 10000 },
    ],
    outs: [{ o: 'gross', label: 'Gross rental yield', main: true, pct: true }, { o: 'net', label: 'Net rental yield', pct: true }, { o: 'annual', label: 'Annual rental income' }] },
];

/** Service 06 demonstration. Booking at any point cancels every reminder not yet sent. In the scripted story the customer books on day 5. */
export const followup = {
  bookDay: 5, lastDay: 10,
  steps: [
    { day: 1, label: 'Customer requests information', kind: 'start' },
    { day: 2, label: 'Follow-up with the details they asked for', kind: 'reminder' },
    { day: 4, label: 'Helpful reminder', kind: 'reminder' },
    { day: 7, label: 'Second reminder', kind: 'reminder' },
    { day: 10, label: 'Final check-in', kind: 'reminder' },
  ],
};

export const included = {
  status: 'approved' as Status,
  h: ['Six services.', 'One connected system.'],
  d: 'Each service does its own job and hands the customer to the next. Take the ones you need, keep what already works, or let us set up and manage all six.',
  supportH: 'Behind every engagement',
  support: ['Strategy', 'Design', 'Development', 'Customer journey mapping', 'CRM integration', 'Automation', 'Hosting and maintenance where agreed', 'Performance measurement', 'Monthly improvements', 'Reporting'],
  scope: 'Your proposal sets out exactly what is included. Custom development, further integrations and ongoing work beyond it are scoped and priced separately.',
};

export const monthly = {
  status: 'approved' as Status,
  h: ['Your website keeps working.', 'So do we.'],
  d: 'A launch is the start. Each month we check that every part still works, improve what the numbers point to and tell you plainly what it produced.',
  note: 'This is our standard monthly scope. The final scope depends on the engagement we agree with you.',
  items: [
    { k: 'Website', d: 'Weekly availability checks, maintenance, security reviews and one targeted website improvement.' },
    { k: 'Local search', d: 'Two Google Business Profile updates, one service or location page improvement and search performance monitoring.' },
    { k: 'Smart enquiry forms', d: 'Weekly submission tests and analysis of where visitors abandon the enquiry journey.' },
    { k: 'Lead response', d: 'Weekly testing of acknowledgements, notifications and customer handover.' },
    { k: 'Interactive tools', d: 'Calculation and functionality checks, with performance reviews.' },
    { k: 'Automatic follow-ups', d: 'Workflow monitoring, stopping-rule checks and one refinement to messaging or timing.' },
    { k: 'Reporting', d: 'One monthly commercial performance report and a 30-minute review meeting.' },
  ],
};

/** The outcome: an ILLUSTRATIVE dashboard. Fictional numbers, used only to show what is measured. */
export const outcome = {
  status: 'approved' as Status,
  h: ['Know what happens', 'after someone finds you.'],
  d: 'We measure the journey from the first visit to a confirmed customer, so you can see where business comes from and where it is lost.',
  note: 'Illustrative figures for a fictional business over one month. They are not client results and not a forecast.',
  views: [
    { key: 'before', label: 'Before', funnel: [4000, 60, 30, 14, 7], response: 'Next working day', sources: [38, 12, 30, 14, 6] },
    { key: 'after', label: 'After', funnel: [4600, 115, 72, 38, 17], response: 'Within the hour', sources: [34, 24, 22, 12, 8] },
  ],
  stages: ['Website visitors', 'Enquiries', 'Qualified enquiries', 'Consultations', 'Confirmed customers'],
  sourceNames: ['Organic search', 'Google Business Profile', 'Referrals', 'Direct', 'Paid advertising'],
  contribution: 'Commercial contribution is reported when you share customer values with us.',
  questions: ['Where are our customers coming from?', 'Which services generate the most interest?', 'How quickly are we responding?', 'Where are we losing enquiries?', 'How many enquiries become customers?', 'What should we improve next?'],
};

/** Golive's own calculator (section 21 of the brief). Defaults give KSh 250,000 a month and KSh 3,000,000 a year. */
export const missedCalc = {
  status: 'approved' as Status,
  h: 'How much could missed enquiries be costing you?',
  d: 'Enter your own figures. The result appears straight away, with no email address needed.',
  fields: [
    { f: 'enquiries', label: 'Monthly enquiries', unit: 'enquiries', value: 100, min: 0, max: 100000, step: 1 },
    { f: 'current', label: 'Current enquiry-to-customer rate', unit: '%', value: 12, min: 0, max: 100, step: 0.5 },
    { f: 'target', label: 'Target rate', unit: '%', value: 17, min: 0, max: 100, step: 0.5 },
    { f: 'contribution', label: 'Average contribution per customer', unit: 'KSh', value: 50000, min: 0, max: 100000000, step: 1000 },
  ],
  note: 'An illustrative scenario based on the figures you enter. It is not a forecast or a promise of results.',
  cta: { label: 'Let’s review your enquiry journey', href: '#review-bottom' },
};

/** Approved client results (confirmed by the director, 18 Dec 2026). Client-approved, measured Sep 2025 to Sep 2026. */
export const results = {
  status: 'approved' as Status,
  h: ['Results clients', 'can point to.'],
  d: 'Every figure is approved by the client and compares September 2025 to September 2026 with the year before.',
  note: 'These results come from Golive’s existing client work. They are not claims about the six-service offer.',
  // slugs of the approved customer stories shown as case studies (src/content/data/stories.ts)
  cases: ['afex-hub', 'ankole-grill', 'lanterns-for-light', 'ebee'],
};

export const start = {
  status: 'approved' as Status,
  h: ['Start with', 'a conversation.'],
  d: 'Four steps. You know the scope, the priorities and the price before any work begins.',
  steps: [
    { k: 'Review', d: 'We review your website, customer journey, enquiry process and current performance.' },
    { k: 'Plan', d: 'We identify the biggest opportunities and agree on scope, priorities and success measures.' },
    { k: 'Build and connect', d: 'We design, develop, integrate, test and launch the agreed solution.' },
    { k: 'Improve', d: 'We monitor performance, review commercial outcomes and make ongoing improvements.' },
  ],
};

/** DRAFT commitments. None is binding until the directors approve the wording and written conditions (and it has had legal review). */
export const guarantees = {
  status: 'draft' as Status,
  h: ['What we', 'commit to.'],
  d: 'Plain commitments about how we work, set out in your agreement.',
  items: [
    { k: 'Clear scope before work begins', d: 'You receive a written scope before any work starts, so both sides know what is and is not included.' },
    { k: 'Transparent pricing', d: 'Our fees, third-party costs and advertising spend are listed separately, with no surprises later.' },
    { k: 'Agreed delivery milestones', d: 'We agree milestones with you in writing and report progress against them.' },
    { k: 'Functional testing', d: 'Every form, tool, message and follow-up is tested before it goes live.' },
    { k: 'Monthly reporting', d: 'On managed engagements you receive a commercial performance report every month.' },
    { k: 'Your data and assets', d: 'You have access to your customer data and the assets agreed in your proposal.' },
    { k: 'Clear accountability', d: 'You know who is responsible for your work and who to speak to.' },
  ],
  limit: 'We do not guarantee search positions, lead volumes, sales or financial returns. What we can commit to is the quality and transparency of the work.',
};

export const faqs: { q: string; a: string; status: Status }[] = [
  { status: 'approved', q: 'What does Golive do?', a: 'We build and manage websites that are connected to how you win customers: being found in search, taking better enquiries, responding to them, helping customers decide and following up. We measure each stage, so you can see what is producing business.' },
  { status: 'approved', q: 'Who do you work with?', a: 'Established businesses and organisations that grow through enquiries, appointments, applications, quotations and bookings. Most of our clients are in Kenya and East Africa.' },
  { status: 'approved', q: 'Can I choose individual services?', a: 'Yes. If one part of your enquiry journey is the weak point, we can start there. We can also set up and manage all six services together.' },
  { status: 'approved', q: 'Can you work with my existing website?', a: 'Yes. If your website already works well, you keep it. We review what you have, identify what is missing and connect the rest to it.' },
  { status: 'approved', q: 'Do I need a completely new website?', a: 'Not always. A new website makes sense when the current one cannot be found, is hard to update or does not lead visitors to enquire. The review tells you which applies to you.' },
  { status: 'approved', q: 'How much does it cost?', a: 'It depends on the scope: the services you need, your integrations and whether we manage the system each month. There are no fixed packages. After the review you receive a written proposal with the price before any work begins.' },
  { status: 'approved', q: 'What do I pay for separately?', a: 'Advertising spend and third-party software, such as a CRM subscription or messaging charges, are separate from our fees. We scope them with you and list them in the proposal.' },
  { status: 'draft', q: 'Is there a monthly management fee?', a: 'Only if you choose ongoing management. It covers the monthly work agreed in your proposal: checks, improvements and a performance report.' },
  { status: 'approved', q: 'How long does implementation take?', a: 'It depends on what is being built and what you already have. We agree delivery milestones with you in writing before work begins, and you can follow progress against them.' },
  { status: 'draft', q: 'Can you integrate with our CRM?', a: 'In most cases, yes. During the review we check how your CRM accepts new contacts and confirm what is possible before we quote. If you do not have a CRM, we can recommend one.' },
  { status: 'draft', q: 'Do you support WhatsApp and SMS?', a: 'Yes, where your accounts and the messaging providers allow it. Automatic messages are sent through business messaging channels, and customers can opt out at any time.' },
  { status: 'draft', q: 'Can you integrate M-PESA?', a: 'M-PESA payments can usually be added through Safaricom’s Daraja API or a payment provider. We confirm what is possible for your account during the review, and scope it separately.' },
  { status: 'approved', q: 'Can you build a custom calculator?', a: 'Yes. Loan repayments, study budgets, trip costs and rental yields are common examples. You supply the rates and rules. We build, test and maintain the tool.' },
  { status: 'approved', q: 'How do automatic follow-ups work?', a: 'When an enquiry, quotation, appointment or application is waiting, a planned message goes out on a schedule you approve. It stops as soon as the customer replies, books or opts out, and a member of your team can take over at any point.' },
  { status: 'approved', q: 'How do you measure results?', a: 'We track the journey from visit to enquiry, qualified enquiry, consultation and customer, along with where enquiries came from and how quickly they were answered. Managed clients receive a monthly report and a 30-minute review meeting.' },
  { status: 'approved', q: 'Do you run paid advertising?', a: 'Yes, as a separately scoped service. Advertising spend is paid to the platform and is not part of our fee.' },
  { status: 'approved', q: 'Who owns the website and customer data?', a: 'You do. The domain, website, content and customer data are yours, held in accounts in your organisation’s name.' },
  { status: 'draft', q: 'What happens if we stop working together?', a: 'You keep your website, domain, content and customer data. The handover steps are set out in your agreement.' },
  { status: 'draft', q: 'Can you support multiple branches?', a: 'Yes. Each branch can have its own location page and Google Business Profile, and enquiries can be routed to the right team.' },
  { status: 'approved', q: 'How do we get started?', a: 'Answer the six questions in “See if you fit”. A director reviews your answers and arranges a free website review.' },
];

/** The six-step qualification form (director's brief, 22 Dec 2026). */
export const review = {
  status: 'approved' as Status,
  title: 'See if you fit',
  intro: 'Six short questions. It takes about two minutes.',
  steps: [
    { key: 'capacity', type: 'choice', q: 'Could your business handle more customers right now?', options: ['Yes, we have capacity', 'Only for selected services', 'We are currently at capacity'], icons: ['check', 'star', 'wait'] },
    { key: 'industry', type: 'choice', cols: 2, q: 'Which industry are you in?', options: ['Financial services', 'Healthcare', 'Education', 'Hospitality and travel', 'Technology', 'Real estate', 'Nonprofits and development', 'Other'], icons: ['bank', 'heart', 'book', 'bed', 'chip', 'building', 'people', 'dots'] },
    { key: 'losing', type: 'multi', q: 'Where are you losing potential customers?', hint: 'Choose all that apply.', options: ['Customers cannot find us', 'Our website generates few enquiries', 'We receive low-quality enquiries', 'We respond too slowly', 'Customers do not complete applications or bookings', 'We struggle to follow up', 'We cannot tell what is working', 'We are unsure'], icons: ['find', 'site', 'funnel', 'clock', 'cal', 'loop', 'chart', 'help'] },
    { key: 'volume', type: 'choice', cols: 2, q: 'How many customer enquiries do you receive each month?', options: ['Fewer than 25', '25–50', '51–100', '101–250', 'More than 250', 'We do not currently track this'], icons: ['chat', 'chat', 'people', 'people', 'chart', 'help'] },
    { key: 'budget', type: 'choice', cols: 2, q: 'What monthly investment have you considered for improving customer acquisition?', hint: 'Exclude advertising and initial implementation costs.', options: ['Below KSh 50,000', 'KSh 50,000–100,000', 'KSh 100,000–200,000', 'KSh 200,000–500,000', 'Above KSh 500,000', 'We need guidance'], icons: ['coins', 'coins', 'coins', 'coins', 'coins', 'talk'] },
    { key: 'contact', type: 'contact', q: 'Tell us about your business.' },
  ],
  times: ['Weekday mornings', 'Weekday afternoons', 'No preference'],
  privacy: 'We use these details to prepare and arrange your website review.',
  marketing: 'Send me occasional updates from Golive. Optional.',
  summary: [['capacity', 'Capacity'], ['industry', 'Industry'], ['losing', 'Losing customers'], ['volume', 'Monthly enquiries'], ['budget', 'Monthly investment'], ['name', 'Name'], ['organisation', 'Organisation'], ['role', 'Role'], ['website', 'Website'], ['email', 'Work email'], ['phone', 'Telephone'], ['time', 'Preferred time']] as [string, string][],
};

export const closing = { h: ['See if', 'you fit.'], d: 'Answer six short questions. A director reviews your answers and arranges a free website review. Times are in East Africa Time.' };
