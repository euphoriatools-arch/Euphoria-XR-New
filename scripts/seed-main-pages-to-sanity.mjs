#!/usr/bin/env node
/**
 * Seed top-level Main Pages into Sanity (no service/industry/project sub-pages).
 */
import { createClient } from '@sanity/client';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadEnvFile(filePath) {
	if (!existsSync(filePath)) return;
	for (const line of readFileSync(filePath, 'utf8').split('\n')) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;
		const eq = trimmed.indexOf('=');
		if (eq < 0) continue;
		const key = trimmed.slice(0, eq).trim();
		const value = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
		if (!(key in process.env)) process.env[key] = value;
	}
}

loadEnvFile(path.join(root, '.env'));
loadEnvFile(path.join(root, 'studio', '.env'));

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;
const apiVersion = process.env.PUBLIC_SANITY_API_VERSION || '2025-01-01';

if (!projectId || projectId === 'yourProjectId') {
	console.error('Missing PUBLIC_SANITY_PROJECT_ID');
	process.exit(1);
}
if (!token) {
	console.error('Missing SANITY_API_WRITE_TOKEN');
	process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

function docId(prefix, key) {
	const hash = createHash('sha1').update(key).digest('hex').slice(0, 16);
	return `${prefix}-${hash}`;
}

/** Top-level site pages only — no services/*, industries/*, portfolio sub-routes, or blog posts. */
const mainPages = [
	{
		slug: 'home',
		title: 'Home',
		navLabel: 'Home',
		summary: 'EuphoriaXR studio homepage for AR, VR, and AI experiences.',
		seoTitle: 'EuphoriaXR | Studio for AR, VR, and AI Experiences',
		metaDescription:
			'EuphoriaXR is a creative technology studio building AR, VR, AI, WebXR, and 3D experiences for training, brands, products, and public teams worldwide.',
	},
	{
		slug: 'about',
		title: 'About',
		navLabel: 'About',
		summary: 'The studio behind the AR, VR, and AI work.',
		seoTitle: 'About EuphoriaXR | AR, VR & AI Studio',
		metaDescription:
			'Learn about EuphoriaXR — the creative technology studio building AR, VR, AI, and spatial experiences for brands and teams worldwide.',
	},
	{
		slug: 'portfolio',
		title: 'Case studies',
		navLabel: 'Case studies',
		summary: 'Sample AR, VR, 360, blockchain, and AI projects.',
		seoTitle: 'Case Studies & Portfolio | EuphoriaXR',
		metaDescription:
			'Explore EuphoriaXR case studies across AR, VR, 360 video, blockchain, and AI — real projects for brands, training, and public teams.',
	},
	{
		slug: 'contact',
		title: 'Contact',
		navLabel: 'Contact',
		summary: 'Tell us what the experience has to do.',
		seoTitle: 'Contact EuphoriaXR | Start a Project',
		metaDescription:
			'Contact EuphoriaXR to start an AR, VR, AI, or spatial computing project. Tell us the audience, constraint, and timeline.',
	},
	{
		slug: 'exr-blogs',
		title: 'EXR Blogs',
		navLabel: 'Blog',
		summary: 'AR, VR, AI insights and expert opinions from EuphoriaXR.',
		seoTitle: 'EXR Blogs - AR, VR & AI Insights',
		metaDescription:
			'Euphoria XR Blogs is a place where you can deep-dive latest AR/VR/AI & TECH Trends, News, interesting Blog Posts & expert opinions.',
	},
	{
		slug: 'privacy-policy',
		title: 'Privacy Policy',
		navLabel: 'Privacy Policy',
		summary: 'How EuphoriaXR collects and uses information.',
		seoTitle: 'Privacy Policy | EuphoriaXR',
		metaDescription: 'Read the EuphoriaXR privacy policy covering how we collect, use, and protect your information.',
	},
	{
		slug: 'terms',
		title: 'Terms of Service',
		navLabel: 'Terms',
		summary: 'Terms governing use of the EuphoriaXR website and services.',
		seoTitle: 'Terms of Service | EuphoriaXR',
		metaDescription: 'Read the EuphoriaXR terms of service for website use and engagement with our studio.',
	},
];

async function main() {
	const tx = client.transaction();
	for (const page of mainPages) {
		tx.createOrReplace({
			_id: docId('sitePage', page.slug),
			_type: 'sitePage',
			title: page.title,
			slug: { _type: 'slug', current: page.slug },
			navLabel: page.navLabel,
			summary: page.summary,
			seoTitle: page.seoTitle,
			metaDescription: page.metaDescription,
			noIndex: false,
		});
	}
	console.log(`Seeding ${mainPages.length} main pages…`);
	await tx.commit({ visibility: 'async' });
	console.log('Done. Open Studio → Pages → Main Pages.');
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
