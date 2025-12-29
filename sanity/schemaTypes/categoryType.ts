import {TagIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const categoryType = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Mô tả về danh mục này',
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      description: 'Emoji hoặc icon cho danh mục (ví dụ: 🏞️, 🍜)',
      type: 'string',
      validation: (Rule) => Rule.max(10),
    }),
    defineField({
      name: 'color',
      title: 'Color',
      description: 'Màu sắc cho UI (ví dụ: from-sky-500 to-cyan-500)',
      type: 'string',
      options: {
        list: [
          {title: 'Sky to Cyan', value: 'from-sky-500 to-cyan-500'},
          {title: 'Indigo to Sky', value: 'from-indigo-500 to-sky-500'},
          {title: 'Emerald to Teal', value: 'from-emerald-500 to-teal-500'},
          {title: 'Slate to Sky', value: 'from-slate-500 to-sky-500'},
          {title: 'Sky to Blue', value: 'from-sky-500 to-blue-600'},
          {title: 'Teal to Cyan', value: 'from-teal-500 to-cyan-500'},
        ],
      },
    }),
    defineField({
      name: 'image',
      title: 'Category Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        })
      ]
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      description: 'Các điểm nổi bật trong danh mục này',
      type: 'array',
      of: [{type: 'string'}],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      icon: 'icon',
      media: 'image',
    },
    prepare(selection) {
      const {title, icon} = selection
      return {
        ...selection,
        subtitle: icon ? `${icon} ${title}` : title,
      }
    },
  },
})
