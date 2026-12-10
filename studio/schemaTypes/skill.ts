import {defineField, defineType} from 'sanity'

export const skill = defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'icon', type: 'string', description: 'One emoji, like 🎨'}),
    defineField({name: 'desc', title: 'Short description', type: 'string'}),
    defineField({
      name: 'level',
      type: 'number',
      description: '0 to 100',
      validation: (r) => r.min(0).max(100),
    }),
    defineField({
      name: 'order',
      type: 'number',
      description: 'Lower numbers show first (1, 2, 3...)',
    }),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'desc'}},
})