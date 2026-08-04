import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';

/**
 * ============================================================================
 * DATABASE INITIALIZATION
 * Connects Drizzle ORM to a local SQLite database (`sqlite.db`) using `better-sqlite3`.
 * Compatible with Vite dev server SSR loader and Bun runtime.
 * ============================================================================
 */

// Initialize SQLite database instance
const sqlite = new Database('sqlite.db');

// Instantiate Drizzle ORM with schema definitions
export const db = drizzle(sqlite, { schema });
