import {defineArrayMember, defineField, defineType} from 'sanity'

const articleBodyBlock = defineArrayMember({
  type: 'block',
  styles: [
    {title: 'Paragraph', value: 'normal'},
    {title: 'Heading 2', value: 'h2'},
    {title: 'Heading 3', value: 'h3'},
    {title: 'Quote', value: 'blockquote'},
  ],
  marks: {
    decorators: [
      {title: 'Strong', value: 'strong'},
      {title: 'Emphasis', value: 'em'},
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [
          defineField({name: 'href', type: 'url', validation: (rule) => rule.required()}),
          defineField({name: 'openInNewTab', type: 'boolean'}),
        ],
      },
    ],
  },
})

const articleBodyImage = defineArrayMember({
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({name: 'alt', type: 'string', title: 'Alternative text', validation: (rule) => rule.required()}),
    defineField({name: 'caption', type: 'string'}),
  ],
})

export const article = defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'eyebrow', type: 'string', title: 'Article label'}),
    defineField({
      name: 'articleType',
      type: 'string',
      title: 'Content type',
      options: {list: [{title: 'Update', value: 'update'}, {title: 'Press release', value: 'pressRelease'}, {title: 'Quick read', value: 'quickRead'}], layout: 'radio'},
      initialValue: 'update',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'homeSection',
      type: 'string',
      title: 'Homepage section',
      options: {list: [{title: 'Latest News', value: 'news'}, {title: 'Stories', value: 'stories'}, {title: 'More from Blueprint', value: 'more'}]},
      initialValue: 'news',
    }),
    defineField({name: 'publishedAt', type: 'datetime', validation: (rule) => rule.required()}),
    defineField({name: 'excerpt', type: 'text', rows: 3, validation: (rule) => rule.max(240)}),
    defineField({name: 'category', type: 'reference', to: [{type: 'category'}]}),
    defineField({name: 'subcategory', type: 'reference', to: [{type: 'subcategory'}]}),
    defineField({name: 'author', type: 'reference', to: [{type: 'author'}]}),
    defineField({
      name: 'mainImage',
      title: 'Lead image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', type: 'string', title: 'Alternative text', validation: (rule) => rule.required()}),
        defineField({name: 'caption', type: 'string'}),
      ],
    }),
    defineField({name: 'body', type: 'array', of: [articleBodyBlock, articleBodyImage]}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
    defineField({
      name: 'seo',
      type: 'object',
      fields: [defineField({name: 'title', type: 'string'}), defineField({name: 'description', type: 'text', rows: 2})],
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'mainImage'}},
})
