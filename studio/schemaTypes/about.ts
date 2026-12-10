import {defineField, defineType} from 'sanity'

export const about = defineType({
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    defineField({name: 'eyebrow', title: 'Small label', type: 'string', description: 'Example: About me'}),
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'paragraphs', type: 'array', of: [{type: 'text', rows: 3}]}),
    defineField({name: 'photo', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'floatTags',
      title: 'Floating tags (max 3)',
      type: 'array',
      of: [{type: 'string'}],
      validation: (r) => r.max(3),
    }),
    defineField({
      name: 'stats',
      type: 'array',
      validation: (r) => r.max(4),
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'value', type: 'number'}),
            defineField({name: 'suffix', type: 'string', description: 'Example: + or %'}),
            defineField({name: 'label', type: 'string'}),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        },
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'About section'})},
})