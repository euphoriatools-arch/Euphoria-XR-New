export type SanityPost = {
	_id: string;
	title: string;
	slug: string;
	excerpt?: string | null;
	seoTitle?: string | null;
	metaDescription?: string | null;
	focusKeywords?: string[] | null;
	publishedAt: string;
	cardDate?: string | null;
	modifiedAt?: string | null;
	readingTime?: number | null;
	noIndex?: boolean | null;
	toc?: string[] | null;
	bodyHtml?: string | null;
	body?: unknown[] | null;
	featuredImageUrl?: string | null;
	image?: string | null;
	imageAlt?: string | null;
	socialImage?: string | null;
	author?: {
		name?: string | null;
		role?: string | null;
		avatar?: string | null;
	} | null;
	categories?: string[] | null;
	primaryCategory?: string | null;
};
