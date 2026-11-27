import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Blueprint',

  projectId: '0gnz51zo',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Blueprint Content')
          .items([
            S.documentTypeListItem('article').title('Articles'),
            S.documentTypeListItem('category').title('Categories'),
            S.documentTypeListItem('subcategory').title('Subcategories'),
            S.documentTypeListItem('author').title('Authors'),
            S.documentTypeListItem('product').title('Products'),
            S.documentTypeListItem('guide').title('Guides'),
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.documentTypeListItem('standardPage').title('Standard Pages'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
