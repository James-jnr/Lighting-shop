import type { Handle } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { validateSessionToken } from '$lib/server/auth';

/**
 * ============================================================================
 * SVELTEKIT SERVER HANDLE HOOK
 * Intercepts every incoming HTTP request to authenticate user sessions.
 * Sets `event.locals.user` and `event.locals.session` globally across the app.
 * ============================================================================
 */
export const handle: Handle = async ({ event, resolve }) => {
	// Extract raw session token from HttpOnly cookie
	const token = event.cookies.get('session') ?? null;

	// Case 1: No cookie present — Guest user
	if (token === null) {
		event.locals.user = null;
		event.locals.session = null;
		return resolve(event);
	}

	// Case 2: Validate token against database
	const { session, user } = await validateSessionToken(token);

	if (session !== null) {
		// Session is valid — refresh cookie expiration in user browser (sliding window)
		event.cookies.set('session', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			expires: session.expiresAt
		});
	} else {
		// Token is invalid/expired — clear bad cookie from browser
		event.cookies.delete('session', { path: '/' });
	}

	// Attach authenticated user & session to SvelteKit event locals
	event.locals.user = user;
	event.locals.session = session;

	return resolve(event);
};
