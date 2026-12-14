#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = path.join(root, '.env');
if (existsSync(envPath)) {
	for (const line of readFileSync(envPath, 'utf8').split('\n')) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;
		const eq = trimmed.indexOf('=');
		if (eq < 0) continue;
		const key = trimmed.slice(0, eq).trim();
		const value = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
		if (!(key in process.env)) process.env[key] = value;
	}
}

const url = process.env.SANITY_REBUILD_WEBHOOK_URL;
if (!url) {
	console.error('Set SANITY_REBUILD_WEBHOOK_URL in .env to your Vercel/Netlify deploy hook.');
	process.exit(1);
}

const response = await fetch(url, { method: 'POST' });
console.log(`Rebuild webhook → ${response.status} ${response.statusText}`);
if (!response.ok) process.exit(1);
