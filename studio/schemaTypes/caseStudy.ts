import { defineField, defineType } from 'sanity';
import { seoFields } from './seo';

export const caseStudyType = defineType({
	name: 'caseStudy',
	title: 'Case Study / Project',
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
		}),
		defineField({
			name: 'category',
			title: 'Category',
			type: 'string',
			group: 'content',
			options: {
				list: [
					{ title: 'Augmented Reality', value: 'augmented-reality' },
					{ title: 'Virtual Reality', value: 'virtual-reality' },
					{ title: '360 Videography', value: '360-videography' },
					{ title: 'Blockchain', value: 'blockchain' },
					{ title: 'Artificial Intelligence', value: 'artificial-intelligence' },
				],
			},
		}),
		defineField({
			name: 'clientName',
			title: 'Client name',
			type: 'string',
			group: 'content',
		}),
		defineField({
			name: 'clientIndustry',
			title: 'Client industry',
			type: 'string',
			group: 'content',
		}),
		defineField({
			name: 'year',
			title: 'Year',
			type: 'number',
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
			name: 'gallery',
			title: 'Gallery',
			type: 'array',
			group: 'content',
			of: [
				{
					type: 'image',
					options: { hotspot: true },
					fields: [
						defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
						defineField({ name: 'caption', title: 'Caption', type: 'string' }),
					],
				},
			],
		}),
		defineField({
			name: 'body',
			title: 'Case study content',
			type: 'blockContent',
			group: 'content',
			description: 'Google Doc se copy-paste karo.',
		}),
		defineField({
			name: 'featured',
			title: 'Featured on homepage',
			type: 'boolean',
			group: 'content',
			initialValue: false,
		}),
		...seoFields,
	],
	preview: {
		select: {
			title: 'title',
			subtitle: 'clientName',
			media: 'heroImage',
		},
	},
});
