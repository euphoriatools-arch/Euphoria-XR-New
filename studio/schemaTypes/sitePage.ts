import { defineField, defineType } from 'sanity';
import { seoFields } from './seo';

export const sitePageType = defineType({
	name: 'sitePage',
	title: 'Main Page',
	type: 'document',
	groups: [
		{ name: 'content', title: 'Content', default: true },
		{ name: 'seo', title: 'SEO' },
	],
	fields: [
		defineField({
			name: 'title',
			title: 'Title',
			type: 'string',
			group: 'content',
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: 'slug',
			title: 'URL slug',
			type: 'slug',
			group: 'content',
			options: { source: 'title', maxLength: 96 },
			validation: (rule) => rule.required(),
			description: 'Use home for homepage, about, contact, etc.',
		}),
		defineField({
			name: 'navLabel',
			title: 'Nav label',
			type: 'string',
			group: 'content',
		}),
		defineField({
			name: 'summary',
			title: 'Summary',
			type: 'text',
			rows: 3,
			group: 'content',
		}),
		defineField({
			name: 'heroImage',
			title: 'Hero image',
			type: 'image',
			group: 'content',
			options: { hotspot: true },
			fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
		}),
		defineField({
			name: 'body',
			title: 'Content',
			type: 'blockContent',
			group: 'content',
		}),
		...seoFields,
	],
	preview: {
		select: { title: 'title', subtitle: 'slug.current', media: 'heroImage' },
	},
});
