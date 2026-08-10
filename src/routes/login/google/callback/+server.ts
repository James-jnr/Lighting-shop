import { redirect } from '@sveltejs/kit';
import { OAuth2RequestError } from 'arctic';
import { dev } from '$app/environment';
import type { RequestHandler } from './$types';
import { google, findOrCreateOAuthUser } from '$lib/server/oauth';
import { createSession, generateSessionToken } from '$lib/server/auth';

export const GET: RequestHandler = async ({ url, cookies }) => {
	const code = url.searchParams.get('code');
	const state = url.searchParams.get('state');
	const storedState = cookies.get('google_oauth_state');
	const codeVerifier = cookies.get('google_code_verifier');

	cookies.delete('google_oauth_state', { path: '/' });
	cookies.delete('google_code_verifier', { path: '/' });

	if (!code || !state || !storedState || !codeVerifier || state !== storedState) {
		// Most likely: user cancelled, or the flow was tampered with. Either way,
		// bounce back to /login rather than exposing an OAuth error page.
		throw redirect(303, '/login?error=oauth_failed');
	}

	try {
		const tokens = await google.validateAuthorizationCode(code, codeVerifier);

		const response = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
			headers: { Authorization: `Bearer ${tokens.accessToken()}` }
		});
		const profile: { sub: string; email: string; name?: string } = await response.json();

		const userId = await findOrCreateOAuthUser({
			provider: 'google',
			providerUserId: profile.sub,
			email: profile.email,
			name: profile.name ?? profile.email.split('@')[0]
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