import { toHTML, type PortableTextComponents } from '@portabletext/to-html';

const components: Partial<PortableTextComponents> = {
	types: {
		image: ({ value }) => {
			const src = value?.url || value?.asset?.url;
			if (!src) return '';
			const alt = value?.alt || 'Illustration from the article';
			const caption = value?.caption ? `<figcaption>${value.caption}</figcaption>` : '';
			return `<figure><img src="${src}" alt="${alt}" loading="lazy" decoding="async">${caption}</figure>`;
		},
	},
	marks: {
		link: ({ children, value }) => {
			const href = value?.href || '#';
			const external = /^https?:/i.test(href) || value?.blank;
			return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${children}</a>`;
		},
		underline: ({ children }) => `<u>${children}</u>`,
		code: ({ children }) => `<code>${children}</code>`,
	},
};

export function portableTextToHtml(blocks: unknown[] | null | undefined) {
	if (!blocks?.length) return '';
	return toHTML(blocks as Parameters<typeof toHTML>[0], { components });
}
