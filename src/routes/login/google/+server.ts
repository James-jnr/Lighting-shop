import { redirect } from '@sveltejs/kit';
import { generateCodeVerifier, generateState } from 'arctic';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';
import { google } from '$lib/server/oauth';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
		throw redirect(302, '/login?error=google_not_configured');
	}

	const state = generateState();
	const codeVerifier = generateCodeVerifier();

	const url = google.createAuthorizationURL(state, codeVerifier, ['openid', 'email', 'profile']);

	// Short-lived cookies so the callback can verify this request actually
	// originated from us (state) and finish the PKCE exchange (codeVerifier).
	const cookieOpts = {
		path: '/',
		httpOnly: true,
		sameSite: 'lax' as const,
		secure: !dev,
		maxAge: 60 * 10
	};
	cookies.set('google_oauth_state', state, cookieOpts);
	cookies.set('google_code_verifier', codeVerifier, cookieOpts);

	throw redirect(302, url.toString());
};