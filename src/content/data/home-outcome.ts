/** "The outcome" on /lab/home. Fictional example figures, labelled as such on the page. */
type Row = [label: string, value: number];
const outcome: { q: string; d: string; unit: string; rank?: boolean; cols?: boolean; rows: Row[] }[] = [
  { q: 'Where are customers coming from?', d: 'See which searches, pages and referrals bring people to you, so you know where to put your effort.', unit: '%', rows: [['Organic search', 38], ['Referrals', 30], ['Direct', 14], ['Business profile', 12], ['Advertising', 6]] },
  { q: 'Which services attract interest?', d: 'See what people look at, and how far they get towards asking.', unit: '%', rows: [['Visitors', 100], ['Viewed a service', 46], ['Started a form', 9], ['Enquired', 3]] },
  { q: 'How quickly are we responding?', d: 'See how long each enquiry waits, and who picked it up.', unit: '%', cols: true, rows: [['Within the hour', 58], ['Same day', 27], ['Next day', 11], ['Later', 4]] },
  { q: 'How many become customers?', d: 'Follow enquiries through to confirmed customers, and see where they stop.', unit: '', cols: true, rows: [['Enquiries', 115], ['Qualified', 72], ['Consultations', 38], ['Customers', 17]] },
  { q: 'What should we improve next?', d: 'Each review ends with the next change worth making, based on your own numbers.', unit: '', rank: true, rows: [['Faster replies', 90], ['Shorter form', 64], ['Location page', 41]] },
];
/** Sample monthly report. Fictional figures, labelled on the page. */
export const report = { weeks: [18, 24, 31, 42], total: 115 };
export default outcome;
