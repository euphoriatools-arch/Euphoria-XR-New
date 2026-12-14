/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly PUBLIC_SANITY_PROJECT_ID?: string;
	readonly PUBLIC_SANITY_DATASET?: string;
	readonly PUBLIC_SANITY_API_VERSION?: string;
	readonly SANITY_API_WRITE_TOKEN?: string;
	readonly SANITY_REBUILD_WEBHOOK_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
