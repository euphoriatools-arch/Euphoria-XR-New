#!/usr/bin/env node
/**
 * Import local blog JSON + HTML into Sanity.
 *
 * Prerequisites:
 *   1. Create a Sanity project and copy IDs into .env
 *   2. Create a write token (Editor) at sanity.io/manage → API → Tokens
 *   3. npm install (root)
 *   4. npm run migrate:blog
 */
import { createClient } from '@sanity/client';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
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
	console.error('Missing PUBLIC_SANITY_PROJECT_ID. Copy .env.example → .env and set your project ID.');
	process.exit(1);
}
if (!token) {
	console.error('Missing SANITY_API_WRITE_TOKEN. Create an Editor token in Sanity manage → API.');
	process.exit(1);
}

const client = createClient({
	projectId,
	dataset,
	apiVersion,
	token,
	useCdn: false,
});

const postsDir = path.join(root, 'src/data/blog/posts');
const listingPath = path.join(root, 'src/data/blog/blogs-listing.json');

function slugify(value) {
	return value
		.toLowerCase()
		.replace(/&/g, 'and')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

function toIso(value) {
	const trimmed = String(value || '').trim();
	if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return `${trimmed}T00:00:00.000Z`;
	if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(trimmed)) return `${trimmed.replace(' ', 'T')}.000Z`;
	return new Date(trimmed).toISOString();
}

function docId(prefix, key) {
	const hash = createHash('sha1').update(key).digest('hex').slice(0, 16);
	return `${prefix}-${hash}`;
}

async function main() {
	const listing = JSON.parse(await readFile(listingPath, 'utf8'));
	const files = (await readdir(postsDir)).filter((name) => name.endsWith('.json'));

	const authorName = listing.author?.name || 'Amelia Rose';
	const authorRole = listing.author?.role || 'Content Strategist & Copywriter';
	const authorAvatar = listing.author?.avatar || '';
	const authorId = docId('author', authorName);

	const categoryTitles = new Set();
	const posts = [];

	for (const file of files) {
		const json = JSON.parse(await readFile(path.join(postsDir, file), 'utf8'));
		const htmlFile = file.replace(/\.json$/, '.html');
		const htmlPath = path.join(postsDir, htmlFile);
		let bodyHtml = '';
		try {
			bodyHtml = await readFile(htmlPath, 'utf8');
		} catch {
			bodyHtml = json.content_html || '';
		}
		for (const category of json.categories || []) categoryTitles.add(category);
		if (json.primary_category) categoryTitles.add(json.primary_category);
		posts.push({ json, bodyHtml });
	}

	const categoryIds = new Map();
	const tx = client.transaction();

	tx.createOrReplace({
		_id: authorId,
		_type: 'author',
		name: authorName,
		slug: { _type: 'slug', current: slugify(authorName) },
		role: authorRole,
		avatarUrl: authorAvatar || undefined,
	});

	for (const title of categoryTitles) {
		const id = docId('category', title);
		categoryIds.set(title, id);
		tx.createOrReplace({
			_id: id,
			_type: 'category',
			title,
			slug: { _type: 'slug', current: slugify(title) },
		});
	}

	for (const { json, bodyHtml } of posts) {
		const slug = json.slug;
		const postId = docId('post', slug);
		const categories = (json.categories || []).map((title) => ({
			_type: 'reference',
			_ref: categoryIds.get(title),
			_key: slugify(title),
		}));
		const primary = json.primary_category || json.categories?.[0];
		tx.createOrReplace({
			_id: postId,
			_type: 'post',
			title: json.title,
			slug: { _type: 'slug', current: slug },
			seoTitle: json.seo_title,
			metaDescription: json.meta_description,
			focusKeywords: json.focus_keywords || [],
			author: { _type: 'reference', _ref: authorId },
			categories,
			primaryCategory: primary
				? { _type: 'reference', _ref: categoryIds.get(primary) }
				: undefined,
			featuredImageUrl: json.featured_image,
			publishedAt: toIso(json.date),
			modifiedAt: toIso(json.modified || json.date),
			readingTime: json.reading_time_min || undefined,
			toc: json.toc || [],
			bodyHtml,
		});
	}

	console.log(`Migrating ${posts.length} posts, ${categoryTitles.size} categories, 1 author…`);
	await tx.commit({ visibility: 'async' });
	console.log('Done. Open Studio (`npm run studio`) and confirm the documents.');
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
