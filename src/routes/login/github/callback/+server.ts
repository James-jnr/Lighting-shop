import { redirect } from '@sveltejs/kit';
import { OAuth2RequestError } from 'arctic';
import { dev } from '$app/environment';
import type { RequestHandler } from './$types';
import { github, findOrCreateOAuthUser } from '$lib/server/oauth';
import { createSession, generateSessionToken } from '$lib/server/auth';

export const GET: RequestHandler = async ({ url, cookies }) => {
	const code = url.searchParams.get('code');
	const state = url.searchParams.get('state');
	const storedState = cookies.get('github_oauth_state');

	cookies.delete('github_oauth_state', { path: '/' });

	if (!code || !state || !storedState || state !== storedState) {
		throw redirect(303, '/login?error=oauth_failed');
	}

	try {
		const tokens = await github.validateAuthorizationCode(code);
		const authHeader = { Authorization: `Bearer ${tokens.accessToken()}` };

		const userResponse = await fetch('https://api.github.com/user', { headers: authHeader });
		const profile: { id: number; login: string; name: string | null; email: string | null } =
			await userResponse.json();

		// GitHub only includes `email` on /user if the user made it public.
		// Fall back to the verified-emails endpoint to find their primary one.
		let email = profile.email;
		if (!email) {
			const emailsResponse = await fetch('https://api.github.com/user/emails', { headers: authHeader });
			const emails: { email: string; primary: boolean; verified: boolean }[] = await emailsResponse.json();
			email = emails.find((e) => e.primary && e.verified)?.email ?? emails.find((e) => e.verified)?.email ?? null;
		}

		if (!email) {
			// No verified email available at all — can't safely create/link an account.
			throw redirect(303, '/login?error=no_verified_email');
		}

		const userId = await findOrCreateOAuthUser({
			provider: 'github',
			providerUserId: String(profile.id),
			email,
			name: profile.name ?? profile.login
		});

		const token = generateSessionToken();
		const session = await createSession(token, userId);
		cookies.set('session', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			expires: session.expiresAt
		});

		throw redirect(303, '/products');
	} catch (e) {
		if (e instanceof OAuth2RequestError) {
			throw redirect(303, '/login?error=oauth_failed');
		}
		throw e;
	}
};