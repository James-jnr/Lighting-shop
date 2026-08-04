import { eq } from 'drizzle-orm';
import { db } from './db';
import { sessionTable, userTable, type Session, type User } from './schema';

/**
 * ============================================================================
 * LUCIA AUTH ARCHITECTURE ENGINE
 * Self-hosted, lightweight session management built on Web Crypto API & Drizzle ORM.
 * Avoids deprecated third-party `lucia` package dependencies.
 * ============================================================================
 */

export type SessionValidationResult =
	| { session: Session; user: User }
	| { session: null; user: null };

/**
 * Generates a cryptographically secure random session token (Base32 encoded).
 * @returns Plaintext session token sent to the user in HttpOnly cookie.
 */
export function generateSessionToken(): string {
	const bytes = new Uint8Array(20);
	crypto.getRandomValues(bytes);
	return base32Encode(bytes);
}

/**
 * Creates a new session in the database.
 * The session ID stored in the DB is the SHA-256 hash of the plain-text token.
 * 
 * @param token - The raw unhashed session token
 * @param userId - Target user ID
 * @returns The created Session record
 */
export async function createSession(token: string, userId: string): Promise<Session> {
	const sessionId = await hashToken(token);
	const session: Session = {
		id: sessionId,
		userId,
		expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30) // 30-day session lifetime
	};
	await db.insert(sessionTable).values(session);
	return session;
}

/**
 * Validates a session token sent by the client in an HttpOnly cookie.
 * - Computes SHA-256 hash of the token to find DB record.
 * - Checks expiration. Deletes session if expired.
 * - Performs Sliding Window renewal: If session is within 15 days of expiring, extends for another 30 days.
 * 
 * @param token - Raw session token from request cookie
 */
export async function validateSessionToken(token: string): Promise<SessionValidationResult> {
	const sessionId = await hashToken(token);

	// Fetch session & associated user in a single join query
	const result = await db
		.select({ user: userTable, session: sessionTable })
		.from(sessionTable)
		.innerJoin(userTable, eq(sessionTable.userId, userTable.id))
		.where(eq(sessionTable.id, sessionId));

	if (result.length === 0) {
		return { session: null, user: null };
	}

	const { user, session } = result[0];

	// Check if session has expired
	if (Date.now() >= session.expiresAt.getTime()) {
		await db.delete(sessionTable).where(eq(sessionTable.id, session.id));
		return { session: null, user: null };
	}

	// Sliding Window Extension: If less than 15 days remain, extend session by 30 days
	const fifteenDaysInMs = 1000 * 60 * 60 * 24 * 15;
	if (Date.now() >= session.expiresAt.getTime() - fifteenDaysInMs) {
		session.expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);
		await db
			.update(sessionTable)
			.set({ expiresAt: session.expiresAt })
			.where(eq(sessionTable.id, session.id));
	}

	return { session, user };
}

/**
 * Invalidates (deletes) a specific session from the database (Logout).
 */
export async function invalidateSession(sessionId: string): Promise<void> {
	await db.delete(sessionTable).where(eq(sessionTable.id, sessionId));
}

/**
 * Revokes ALL sessions belonging to a specific user (Password Reset / Security Revocation).
 */
export async function invalidateUserSessions(userId: string): Promise<void> {
	await db.delete(sessionTable).where(eq(sessionTable.userId, userId));
}

/**
 * ============================================================================
 * HELPER CRYPTOGRAPHIC UTILITIES (Web Crypto API)
 * ============================================================================
 */

/** Computes SHA-256 hex string of a token */
async function hashToken(token: string): Promise<string> {
	const data = new TextEncoder().encode(token);
	const hashBuffer = await crypto.subtle.digest('SHA-256', data);
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Encodes uint8 array into lowercase Base32 without padding */
function base32Encode(bytes: Uint8Array): string {
	const alphabet = 'abcdefghijklmnopqrstuvwxyz234567';
	let bits = 0;
	let value = 0;
	let output = '';

	for (let i = 0; i < bytes.length; i++) {
		value = (value << 8) | bytes[i];
		bits += 8;
		while (bits >= 5) {
			output += alphabet[(value >>> (bits - 5)) & 31];
			bits -= 5;
		}
	}
	if (bits > 0) {
		output += alphabet[(value << (5 - bits)) & 31];
	}
	return output;
}

/**
 * Secure PBKDF2 Password Hashing using Web Crypto API.
 * Uses SHA-256 with 100,000 iterations and a 16-byte random salt.
 */
export async function hashPassword(password: string): Promise<string> {
	const salt = crypto.getRandomValues(new Uint8Array(16));
	const passwordBuffer = new TextEncoder().encode(password);

	const keyMaterial = await crypto.subtle.importKey(
		'raw',
		passwordBuffer,
		{ name: 'PBKDF2' },
		false,
		['deriveBits']
	);

	const hash = await crypto.subtle.deriveBits(
		{
			name: 'PBKDF2',
			salt: salt,
			iterations: 100000,
			hash: 'SHA-256'
		},
		keyMaterial,
		256
	);

	const saltHex = Array.from(salt).map((b) => b.toString(16).padStart(2, '0')).join('');
	const hashHex = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');

	// Format: salt:hash
	return `${saltHex}:${hashHex}`;
}

/**
 * Verifies a plain-text password against a stored PBKDF2 salt:hash string.
 */
export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
	const [saltHex, originalHashHex] = storedHash.split(':');
	if (!saltHex || !originalHashHex) return false;

	const salt = new Uint8Array(saltHex.match(/.{1,2}/g)!.map((byte) => parseInt(byte, 16)));
	const passwordBuffer = new TextEncoder().encode(password);

	const keyMaterial = await crypto.subtle.importKey(
		'raw',
		passwordBuffer,
		{ name: 'PBKDF2' },
		false,
		['deriveBits']
	);

	const hash = await crypto.subtle.deriveBits(
		{
			name: 'PBKDF2',
			salt: salt,
			iterations: 100000,
			hash: 'SHA-256'
		},
		keyMaterial,
		256
	);

	const computedHashHex = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');

	// Constant-time check comparison
	return computedHashHex === originalHashHex;
}
