import { defineField } from 'sanity';

export const seoFields = [
	defineField({
		name: 'seoTitle',
		title: 'SEO title',
		type: 'string',
		group: 'seo',
		validation: (rule) => rule.max(70),
	}),
	defineField({
		name: 'metaDescription',
		title: 'Meta description',
		type: 'text',
		rows: 3,
		group: 'seo',
		validation: (rule) => rule.max(180),
	}),
	defineField({
		name: 'socialImage',
		title: 'Social share image',
		type: 'image',
		group: 'seo',
		options: { hotspot: true },
		fields: [
			defineField({
				name: 'alt',
				title: 'Alt text',
				type: 'string',
			}),
		],
	}),
	defineField({
		name: 'noIndex',
		title: 'Hide from search engines',
		type: 'boolean',
		group: 'seo',
		initialValue: false,
	}),
];
