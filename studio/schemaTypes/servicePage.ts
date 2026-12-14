import { defineField, defineType } from 'sanity';
import { seoFields } from './seo';

const textBlock = defineField({
	name: 'item',
	type: 'object',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string' }),
		defineField({ name: 'body', title: 'Body', type: 'text', rows: 3 }),
	],
	preview: { select: { title: 'title' } },
});

export const servicePageType = defineType({
	name: 'servicePage',
	title: 'Service Page',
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
			description: 'e.g. services/smart-glasses-app-development',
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
			name: 'eyebrow',
			title: 'Eyebrow',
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
			name: 'intro',
			title: 'Intro',
			type: 'array',
			of: [{ type: 'text' }],
			group: 'content',
		}),
		defineField({
			name: 'body',
			title: 'Article / body',
			type: 'blockContent',
			group: 'content',
			description: 'Google Doc se copy-paste karo — formatting auto adjust hogi.',
		}),
		defineField({
			name: 'benefits',
			title: 'Benefits',
			type: 'array',
			of: [textBlock],
			group: 'content',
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
