import { createClient, type SanityClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.PUBLIC_SANITY_DATASET as string | undefined) || 'production';
const apiVersion = (import.meta.env.PUBLIC_SANITY_API_VERSION as string | undefined) || '2025-01-01';

export function isSanityConfigured() {
	return Boolean(projectId && projectId !== 'yourProjectId');
}

let client: SanityClient | undefined;

export function getSanityClient() {
	if (!isSanityConfigured()) {
		throw new Error('Sanity is not configured. Set PUBLIC_SANITY_PROJECT_ID in .env');
	}
	if (!client) {
		client = createClient({
			projectId: projectId!,
			dataset,
			apiVersion,
			useCdn: false,
			perspective: 'published',
		});
	}
	return client;
}

export function urlForImage(source: Parameters<ReturnType<typeof imageUrlBuilder>['image']>[0]) {
	return imageUrlBuilder(getSanityClient()).image(source);
}
