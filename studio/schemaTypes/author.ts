import {defineField, defineType} from 'sanity'

export const author = defineType({
  name: 'author',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'name'}, validation: (rule) => rule.required()}),
    defineField({name: 'role', type: 'string'}),
    defineField({name: 'bio', type: 'text', rows: 4}),
    defineField({name: 'portrait', type: 'image', options: {hotspot: true}, fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'})]}),
    defineField({name: 'email', type: 'string', validation: (rule) => rule.email()}),
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'portrait'}},
})
