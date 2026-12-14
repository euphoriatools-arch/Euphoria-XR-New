import { defineArrayMember, defineType } from 'sanity';

export const blockContentType = defineType({
	name: 'blockContent',
	title: 'Article',
	type: 'array',
	of: [
		defineArrayMember({
			type: 'block',
			styles: [
				{ title: 'Normal', value: 'normal' },
				{ title: 'H2', value: 'h2' },
				{ title: 'H3', value: 'h3' },
				{ title: 'H4', value: 'h4' },
				{ title: 'Quote', value: 'blockquote' },
			],
			lists: [
				{ title: 'Bullet', value: 'bullet' },
				{ title: 'Numbered', value: 'number' },
			],
			marks: {
				decorators: [
					{ title: 'Bold', value: 'strong' },
					{ title: 'Italic', value: 'em' },
					{ title: 'Underline', value: 'underline' },
				],
				annotations: [
					{
						name: 'link',
						type: 'object',
						title: 'Link',
						fields: [
							{
								name: 'href',
								type: 'url',
								title: 'URL',
								validation: (rule) =>
									rule.uri({
										allowRelative: true,
										scheme: ['http', 'https', 'mailto', 'tel'],
									}),
							},
							{
								name: 'blank',
								type: 'boolean',
								title: 'Open in new tab',
								initialValue: false,
							},
						],
					},
				],
			},
		}),
		defineArrayMember({
			type: 'image',
			options: { hotspot: true },
			fields: [
				{
					name: 'alt',
					type: 'string',
					title: 'Alt text',
				},
				{
					name: 'caption',
					type: 'string',
					title: 'Caption',
				},
			],
		}),
	],
});
