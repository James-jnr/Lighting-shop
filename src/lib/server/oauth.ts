import { Google, GitHub } from 'arctic';
import { eq, and } from 'drizzle-orm';
import { env } from '$env/dynamic/private';
import { db } from './db';
import { userTable, oauthAccountTable } from './schema';

/**
 * ============================================================================
 * OAUTH CLIENTS
 * Built with `arctic` — a minimal OAuth 2.0 client library (same author as
 * the session-auth pattern already used in auth.ts). No SDK bloat: this just
 * builds authorization URLs and exchanges codes for tokens.
 * ============================================================================
 */

function callbackUrl(path: string) {
	// PUBLIC_ORIGIN e.g. "http://localhost:5173" locally, your real domain in prod.
	// Must exactly match what's registered in the Google/GitHub OAuth app config.
	return `${env.PUBLIC_ORIGIN ?? 'http://localhost:5173'}${path}`;
}

export const google = new Google(
	env.GOOGLE_CLIENT_ID ?? '',
	env.GOOGLE_CLIENT_SECRET ?? '',
	callbackUrl('/login/google/callback')
);

export const github = new GitHub(
	env.GITHUB_CLIENT_ID ?? '',
	env.GITHUB_CLIENT_SECRET ?? '',
	callbackUrl('/login/github/callback')
);

/** Minimal shape both providers' callback routes normalize their profile into. */
type OAuthProfile = {
	provider: 'google' | 'github';
	providerUserId: string;
	email: string;
	name: string;
};

/**
 * Finds-or-creates the local user for an OAuth login, per this project's
 * chosen policy: if the provider's email matches an existing account
 * (password-based or a different provider), link this provider to that
 * same account rather than creating a duplicate.
 *
 * Returns the local user id to create a session for.
 */
export async function findOrCreateOAuthUser(profile: OAuthProfile): Promise<string> {
	// 1. Already linked? (this exact provider + provider-user-id combo)
	const [existingLink] = await db
		.select()
		.from(oauthAccountTable)
		.where(
			and(
				eq(oauthAccountTable.provider, profile.provider),
				eq(oauthAccountTable.providerUserId, profile.providerUserId)
			)
		);

	if (existingLink) {
		return existingLink.userId;
	}

	// 2. Not linked yet — does a user with this email already exist
	//    (signed up with a password, or linked a different provider)?
	const [existingUser] = await db.select().from(userTable).where(eq(userTable.email, profile.email));

	const userId = existingUser?.id ?? crypto.randomUUID();

	if (!existingUser) {
		// Brand new person — OAuth-verified email counts as verified, no
		// password set (passwordHash is nullable for exactly this case).
		await db.insert(userTable).values({
			id: userId,
			name: profile.name,
			email: profile.email,
			passwordHash: null,
			emailVerified: true
		});
	}

	// 3. Link this provider to the (existing or just-created) user.
	await db.insert(oauthAccountTable).values({
		provider: profile.provider,
		providerUserId: profile.providerUserId,
		userId
	});

	return userId;
}