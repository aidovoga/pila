import {defineArrayMember, defineField, defineType} from 'sanity'

export const standardPage = defineType({
  name: 'standardPage',
  title: 'Standard Page',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (rule) => rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({name: 'mainImage', type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'})]}),
    defineField({name: 'body', type: 'array', of: [defineArrayMember({type: 'block'}), defineArrayMember({type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'}), defineField({name: 'caption', type: 'string'})]})]}),
    defineField({name: 'seo', type: 'object', fields: [defineField({name: 'title', type: 'string'}), defineField({name: 'description', type: 'text', rows: 2})]}),
  ],
  preview: {select: {title: 'title', subtitle: 'slug.current', media: 'mainImage'}},
})
