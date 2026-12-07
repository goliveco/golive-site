import { defineArrayMember, defineField, defineType } from 'sanity';

const str = (name: string, title?: string, rows?: number) =>
  defineField({ name, title, type: rows ? 'text' : 'string', ...(rows ? { rows } : {}) });
const strings = (name: string, title?: string) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'string' })] });
const list = (name: string, title: string, fields: ReturnType<typeof defineField>[], preview = 'title') =>
  defineField({
    name, title, type: 'array',
    of: [defineArrayMember({ type: 'object', fields, preview: { select: { title: preview } } })],
  });

export const SINGLETONS = [
  { id: 'siteSettings', title: 'Site settings' },
  { id: 'homePage', title: 'Home page' },
  { id: 'aboutPage', title: 'About page' },
  { id: 'processPage', title: 'Process' },
];

const siteSettings = defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document',
  fields: [
    str('name', 'Company name'), str('tagline'),
    defineField({ name: 'founded', type: 'number', title: 'Year founded' }),
    str('url', 'Website'), str('email', 'Main email'),
    defineField({ name: 'leadRecipients', title: 'Enquiry recipients', type: 'object',
      fields: [str('to', 'Send to'), strings('cc', 'Copy to')] }),
    strings('phones'), str('whatsapp', 'WhatsApp link'),
    list('offices', 'Offices', [str('country'), str('city'), strings('lines', 'Address lines')], 'city'),
    str('footerBlurb', 'Footer description', 3), str('copyright'),
  ],
});

const homePage = defineType({
  name: 'homePage', title: 'Home page', type: 'document',
  fields: [
    defineField({ name: 'hero', type: 'object', fields: [str('eyebrow'), str('h1', 'Headline'), str('lead', 'Intro', 3)] }),
    strings('actions', 'Actions we design for'),
    list('triggers', 'Sound familiar? cards', [str('title'), str('body', 'Situation', 2), str('start', 'Where we start'), str('how', 'How', 3)]),
    list('benefits', 'What changes', [str('num'), str('title'), str('body', undefined, 3)]),
    list('faq', 'FAQ', [str('q', 'Question'), str('a', 'Answer', 3)], 'q'),
    list('callPoints', 'What happens on the call', [str('n', 'Number'), str('t', 'Text')], 't'),
  ],
});

const processPage = defineType({
  name: 'processPage', title: 'Process', type: 'document',
  fields: [
    list('wheelStages', 'Four stages (home page)', [str('num'), str('title'), str('body', undefined, 3)]),
    list('stages', 'Process stages (about page)', [str('num'), str('title'), str('body', undefined, 2), str('detail', undefined, 3), str('output', 'You get', 2)]),
    list('sixQuestions', 'Six questions', [str('w', 'Word'), str('q', 'Question'), str('body', undefined, 2)], 'q'),
  ],
});

const aboutPage = defineType({
  name: 'aboutPage', title: 'About page', type: 'document',
  fields: [list('values', 'Values', [str('title'), str('body', undefined, 3)])],
});

const service = defineType({
  name: 'service', title: 'Service', type: 'document',
  orderings: [{ title: 'Number', name: 'num', by: [{ field: 'num', direction: 'asc' }] }],
  fields: [
    str('title'),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    str('num', 'Number (01, 02…)'),
    defineField({ name: 'step', title: 'Plan / Build / Grow step', type: 'string', options: { list: ['Plan', 'Build', 'Grow', 'Plan · Build'] } }),
    str('summary', undefined, 2), str('detail', undefined, 4), str('problem', 'The problem', 2),
    strings('rightFor', 'Right for'),
    list('approach', 'How we work', [str('title'), str('body', undefined, 2)]),
    strings('deliverables', 'What you get'),
  ],
  preview: { select: { title: 'title', subtitle: 'num' } },
});

const caseStudy = defineType({
  name: 'caseStudy', title: 'Case study', type: 'document',
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  fields: [
    str('client'), str('title', 'Page title'),
    defineField({ name: 'slug', type: 'slug', options: { source: 'client' }, validation: (r) => r.required() }),
    defineField({ name: 'order', type: 'number', title: 'Display order' }),
    str('sector'), str('action', 'The action people take'), str('services', 'Services line'),
    defineField({ name: 'image', type: 'image', options: { hotspot: true }, description: 'Upload to replace the current image.' }),
    defineField({ name: 'img', type: 'string', title: 'Current image file', readOnly: true }),
    str('scope', 'Summary', 2), str('url', 'Live site'), str('urlLabel', 'Live site label'),
    str('metricN', 'Headline number'), str('metricL', 'Headline number label'),
    str('brief', undefined, 3), str('challenge', undefined, 3),
    list('approach', 'What we did', [str('title'), str('body', undefined, 2)]),
    strings('built', 'What we built'), str('outcome', undefined, 2),
  ],
  preview: { select: { title: 'client', subtitle: 'sector', media: 'image' } },
});

const clientLogo = defineType({
  name: 'clientLogo', title: 'Client logo', type: 'document',
  fields: [
    str('name'), str('key'), defineField({ name: 'order', type: 'number' }),
    defineField({ name: 'logo', type: 'image', description: 'Upload to replace the current logo.' }),
    defineField({ name: 'file', type: 'string', title: 'Current logo file', readOnly: true }),
    defineField({ name: 'width', type: 'number' }), defineField({ name: 'height', type: 'number' }),
  ],
  preview: { select: { title: 'name', media: 'logo' } },
});

export const schemaTypes = [siteSettings, homePage, processPage, aboutPage, service, caseStudy, clientLogo];
