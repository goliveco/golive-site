import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes, SINGLETONS } from './schemaTypes';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? 'onf5b7d5';
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production';

export default defineConfig({
  name: 'golive',
  title: 'Golive Interactive',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            ...SINGLETONS.map(({ id, title }) =>
              S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id)),
            ),
            S.divider(),
            S.documentTypeListItem('service').title('Services'),
            S.documentTypeListItem('caseStudy').title('Case studies'),
            S.documentTypeListItem('clientLogo').title('Client logos'),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    // Singletons can't be created again from the "new document" menu.
    templates: (t) => t.filter(({ schemaType }) => !SINGLETONS.some((s) => s.id === schemaType)),
  },
  document: {
    actions: (input, { schemaType }) =>
      SINGLETONS.some((s) => s.id === schemaType)
        ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
});
