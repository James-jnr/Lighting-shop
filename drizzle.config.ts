import { defineConfig } from 'drizzle-kit';

/**
 * ============================================================================
 * DRIZZLE KIT CONFIG
 * Points drizzle-kit at the schema + local SQLite file so we can generate
 * and apply migrations. Run:
 *   bunx drizzle-kit generate   -> writes SQL migration files to ./drizzle
 *   bunx drizzle-kit migrate    -> applies them to sqlite.db
 * ============================================================================
 */
export default defineConfig({
	schema: './src/lib/server/schema.ts',
	out: './drizzle',
	dialect: 'sqlite',
	dbCredentials: {
		url: './sqlite.db'
	},
	verbose: true,
	strict: true
});
