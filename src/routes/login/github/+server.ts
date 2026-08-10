import { redirect } from '@sveltejs/kit';
import { generateState } from 'arctic';
import { dev } from '$app/environment';
import type { RequestHandler } from './$types';
import { github } from '$lib/server/oauth';

export const GET: RequestHandler = async ({ cookies }) => {
	const state = generateState();

	// GitHub's OAuth flow doesn't use PKCE (no code verifier needed) — just state.
	const url = github.createAuthorizationURL(state, ['user:email']);

	cookies.set('github_oauth_state', state, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev,
		maxAge: 60 * 10
	});

	throw redirect(302, url.toString());
};