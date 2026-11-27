import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'siteName', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'tagline', type: 'string'}),
    defineField({name: 'navigation', type: 'array', of: [defineArrayMember({type: 'object', fields: [defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}), defineField({name: 'url', type: 'string', validation: (rule) => rule.required()})]})]}),
    defineField({name: 'storiesTitle', type: 'string'}),
    defineField({name: 'storiesDescription', type: 'text', rows: 2}),
    defineField({name: 'footerText', type: 'string'}),
    defineField({name: 'pressEmail', type: 'string', validation: (rule) => rule.email()}),
  ],
})
