import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';

/**
 * ============================================================================
 * USER TABLE
 * Stores core user credentials, email verification status, and metadata.
 * ============================================================================
 */
export const userTable = sqliteTable('user', {
	/** Unique primary key (UUID string) */
	id: text('id').primaryKey(),

	/** Display name captured at sign-up */
	name: text('name').notNull(),
	
	/** User's primary email address (unique constraint) */
	email: text('email').notNull().unique(),
	
	/** Cryptographically hashed password (Scrypt / Argon2id / PBKDF2). Null for accounts created via OAuth only. */
	passwordHash: text('password_hash'),
	
	/** Flag indicating if the user has completed email verification */
	emailVerified: integer('email_verified', { mode: 'boolean' }).notNull().default(false),
	
	/** User role ('admin' | 'user') */
	role: text('role').notNull().default('user'),

	/** Timestamp when the account was registered */
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

/**
 * ============================================================================
 * OAUTH ACCOUNT TABLE
 * Links a third-party identity (Google, GitHub, ...) to a row in userTable.
 * One user can have multiple linked providers; a provider account can only
 * ever point at one user (composite primary key below enforces that).
 * ============================================================================
 */
export const oauthAccountTable = sqliteTable(
	'oauth_account',
	{
		/** 'google' | 'github' */
		provider: text('provider').notNull(),

		/** The stable, unique user ID *from that provider* (not our own user.id) */
		providerUserId: text('provider_user_id').notNull(),

		/** Foreign key referencing user.id */
		userId: text('user_id')
			.notNull()
			.references(() => userTable.id, { onDelete: 'cascade' }),

		/** Timestamp when this provider was linked */
		createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
	},
	(table) => [primaryKey({ columns: [table.provider, table.providerUserId] })]
);

/**
 * ============================================================================
 * SESSION TABLE (Lucia-style Session Architecture)
 * Stores server-side sessions linked to active session tokens.
 * The session ID in the database is the SHA-256 hash of the client's cookie token.
 * ============================================================================
 */
export const sessionTable = sqliteTable('session', {
	/** SHA-256 hash of the plain-text session token stored in client's HttpOnly cookie */
	id: text('id').primaryKey(),
	
	/** Foreign key referencing user.id */
	userId: text('user_id')
		.notNull()
		.references(() => userTable.id, { onDelete: 'cascade' }),
	
	/** Absolute expiration timestamp (e.g. 30 days from creation/last sliding window renewal) */
	expiresAt: integer('expires_at', { mode: 'timestamp' }).notNull()
});

/**
 * ============================================================================
 * EMAIL VERIFICATION CODE TABLE
 * Stores temporary 6-digit verification codes for user email verification & password resets.
 * ============================================================================
 */
export const emailVerificationCodeTable = sqliteTable('email_verification_code', {
	/** Unique record identifier */
	id: text('id').primaryKey(),
	
	/** Target user ID requiring verification */
	userId: text('user_id')
		.notNull()
		.references(() => userTable.id, { onDelete: 'cascade' }),
	
	/** Email address being verified */
	email: text('email').notNull(),
	
	/** 6-digit numeric verification code or random string token */
	code: text('code').notNull(),
	
	/** Expiration timestamp (typically 15 minutes from generation) */
	expiresAt: integer('expires_at', { mode: 'timestamp' }).notNull()
});

/**
 * ============================================================================
 * PRODUCT TABLE
 * E-commerce store product catalog table for Lūmen.
 * ============================================================================
 */
export const productTable = sqliteTable('product', {
	/** Unique product ID */
	id: integer('id').primaryKey({ autoIncrement: true }),
	
	/** Product title/name */
	name: text('name').notNull(),
	
	/** Category (e.g., 'Pendant', 'Floor Lamp', 'Table Lamp', 'Sconce') */
	category: text('category').notNull(),
	
	/** Unit price in KES */
	price: integer('price').notNull(),
	
	/** Image asset URL */
	image: text('image').notNull(),
	
	/** Product description text */
	description: text('description'),
	
	/** Creation timestamp */
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

/** Infer TypeScript Types from Drizzle Table Schemas */
export type User = typeof userTable.$inferSelect;
export type NewUser = typeof userTable.$inferInsert;

export type Session = typeof sessionTable.$inferSelect;
export type NewSession = typeof sessionTable.$inferInsert;

export type EmailVerificationCode = typeof emailVerificationCodeTable.$inferSelect;
export type OAuthAccount = typeof oauthAccountTable.$inferSelect;
export type Product = typeof productTable.$inferSelect;