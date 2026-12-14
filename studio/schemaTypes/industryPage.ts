import { defineField, defineType } from 'sanity';
import { seoFields } from './seo';

export const industryPageType = defineType({
	name: 'industryPage',
	title: 'Industry Page',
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
			options: { source: 'title', maxLength: 120 },
			validation: (rule) => rule.required(),
			description: 'e.g. industries/healthcare',
		}),
		defineField({
			name: 'h1',
			title: 'H1',
			type: 'string',
			group: 'content',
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
			description: 'Google Doc se copy-paste karo.',
		}),
		defineField({
			name: 'faqs',
			title: 'FAQs',
			type: 'array',
			of: [
				{
					type: 'object',
					fields: [
						defineField({ name: 'question', title: 'Question', type: 'string' }),
						defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 3 }),
					],
					preview: { select: { title: 'question' } },
				},
			],
			group: 'content',
		}),
		...seoFields,
	],
	preview: {
		select: { title: 'title', subtitle: 'slug.current', media: 'heroImage' },
	},
});
