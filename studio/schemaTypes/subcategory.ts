import {defineField, defineType} from 'sanity'

export const subcategory = defineType({
  name: 'subcategory',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (rule) => rule.required()}),
    defineField({name: 'category', type: 'reference', to: [{type: 'category'}], validation: (rule) => rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3}),
  ],
  preview: {select: {title: 'title', subtitle: 'category.title'}},
})
