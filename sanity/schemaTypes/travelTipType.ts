import {BulbOutlineIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const travelTipType = defineType({
  name: 'travelTip',
  title: 'Travel Tip',
  type: 'document',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'category',
      title: 'Category',
      description: 'Danh mục mẹo (ví dụ: Chuẩn Bị Hành Lý, Di Chuyển)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'category',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Tips',
      description: 'Danh sách các mẹo trong danh mục này',
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      description: 'Emoji cho category (optional)',
      type: 'string',
    }),
    defineField({
      name: 'order',
      title: 'Order',
      description: 'Thứ tự hiển thị (số nhỏ hơn hiển thị trước)',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      category: 'category',
      icon: 'icon',
      itemCount: 'items',
    },
    prepare(selection) {
      const {category, icon, itemCount} = selection
      const count = Array.isArray(itemCount) ? itemCount.length : 0
      return {
        title: category,
        subtitle: icon ? `${icon} • ${count} tips` : `${count} tips`,
        media: BulbOutlineIcon,
      }
    },
  },
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
})

