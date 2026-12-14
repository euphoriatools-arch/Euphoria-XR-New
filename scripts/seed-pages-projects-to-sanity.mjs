#!/usr/bin/env node
/**
 * Seed all service pages, industry pages, and case-study projects into Sanity.
 */
import { createClient } from '@sanity/client';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
	return `${prefix}-${createHash('sha1').update(key).digest('hex').slice(0, 16)}`;
}

function withKeys(items, mapItem) {
	return (items || []).map((item, index) => ({
		_key: `item-${index}`,
		...mapItem(item),
	}));
}

function parseFrontmatter(raw) {
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return {};
	const data = {};
	const lines = match[1].split(/\r?\n/);
	let currentKey = null;
	let indentMode = null;
	for (const line of lines) {
		const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
		if (kv && !line.startsWith(' ') && !line.startsWith('\t')) {
			currentKey = kv[1];
			const value = kv[2].trim();
			if (value === '' || value === '|' || value === '>') {
				data[currentKey] = '';
				indentMode = 'scalar';
			} else if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
				data[currentKey] = value.slice(1, -1);
				indentMode = null;
			} else if (value === 'true' || value === 'false') {
				data[currentKey] = value === 'true';
				indentMode = null;
			} else if (/^\d+$/.test(value)) {
				data[currentKey] = Number(value);
				indentMode = null;
			} else {
				data[currentKey] = value;
				indentMode = null;
			}
			continue;
		}
		const nested = line.match(/^\s{2}([A-Za-z0-9_]+):\s*(.*)$/);
		if (nested && currentKey) {
			if (typeof data[currentKey] !== 'object' || data[currentKey] === null || Array.isArray(data[currentKey])) {
				data[currentKey] = {};
			}
			let nestedValue = nested[2].trim();
			if ((nestedValue.startsWith('"') && nestedValue.endsWith('"')) || (nestedValue.startsWith("'") && nestedValue.endsWith("'"))) {
				nestedValue = nestedValue.slice(1, -1);
			} else if (nestedValue === 'true' || nestedValue === 'false') {
				nestedValue = nestedValue === 'true';
			} else if (/^\d+$/.test(nestedValue)) {
				nestedValue = Number(nestedValue);
			}
			data[currentKey][nested[1]] = nestedValue;
			indentMode = null;
			continue;
		}
		if (indentMode === 'scalar' && currentKey && /^\s+/.test(line)) {
			data[currentKey] = `${data[currentKey] ? `${data[currentKey]} ` : ''}${line.trim()}`.trim();
		}
	}
	return data;
}

function loadProjects() {
	const dir = path.join(root, 'src/content/projects');
	return readdirSync(dir)
		.filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
		.map((name) => {
			const raw = readFileSync(path.join(dir, name), 'utf8');
			const data = parseFrontmatter(raw);
			return {
				title: data.title || name.replace(/\.(md|mdx)$/, ''),
				slug: data.slug || name.replace(/\.(md|mdx)$/, ''),
				category: data.category || undefined,
				clientName: data.client?.name || undefined,
				clientIndustry: data.client?.industry || undefined,
				year: typeof data.year === 'number' ? data.year : undefined,
				summary: data.summary || '',
				featured: Boolean(data.featured),
				seoTitle: data.seo?.title || data.title,
				metaDescription: data.seo?.description || data.summary || '',
			};
		});
}

async function main() {
	const { servicePages } = await import(pathToFileURL(path.join(root, 'src/data/services.ts')).href);
	const { industryPages } = await import(pathToFileURL(path.join(root, 'src/data/industries.ts')).href);
	const projects = loadProjects();

	const tx = client.transaction();

	for (const page of servicePages) {
		tx.createOrReplace({
			_id: docId('servicePage', page.slug),
			_type: 'servicePage',
			title: page.title,
			slug: { _type: 'slug', current: page.slug },
			h1: page.h1,
			navLabel: page.navLabel,
			eyebrow: page.eyebrow,
			summary: page.summary,
			intro: page.intro || [],
			benefits: withKeys(page.benefits, (item) => ({ title: item.title, body: item.body })),
			faqs: withKeys(page.faqs, (item) => ({ question: item.question, answer: item.answer })),
			seoTitle: page.title,
			metaDescription: page.description,
			noIndex: false,
		});
	}

	for (const page of industryPages) {
		tx.createOrReplace({
			_id: docId('industryPage', page.slug),
			_type: 'industryPage',
			title: page.title,
			slug: { _type: 'slug', current: page.slug },
			h1: page.h1,
			navLabel: page.navLabel,
			summary: page.summary,
			faqs: withKeys(page.faqs, (item) => ({ question: item.question, answer: item.answer })),
			seoTitle: page.title,
			metaDescription: page.description,
			noIndex: false,
		});
	}

	for (const project of projects) {
		tx.createOrReplace({
			_id: docId('caseStudy', project.slug),
			_type: 'caseStudy',
			title: project.title,
			slug: { _type: 'slug', current: project.slug },
			category: project.category,
			clientName: project.clientName,
			clientIndustry: project.clientIndustry,
			year: project.year,
			summary: project.summary,
			featured: project.featured,
			seoTitle: project.seoTitle,
			metaDescription: project.metaDescription,
			noIndex: false,
		});
	}

	console.log(
		`Seeding ${servicePages.length} services, ${industryPages.length} industries, ${projects.length} case studies…`,
	);
	await tx.commit({ visibility: 'async' });
	console.log('Done. Check Studio → Pages → Services / Industries / Case-study.');
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
