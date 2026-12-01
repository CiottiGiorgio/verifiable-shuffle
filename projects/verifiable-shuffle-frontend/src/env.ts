import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_ALGOD_SERVER: { public: true, static: true },
	PUBLIC_ALGOD_PORT: { public: true, static: true },
	PUBLIC_INDEXER_SERVER: { public: true, static: true },
	PUBLIC_INDEXER_PORT: { public: true, static: true },
	PUBLIC_APP_CREATOR: { public: true, static: true }
});
