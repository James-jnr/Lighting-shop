import { redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { invalidateSession } from '$lib/server/auth';

/**
 * POST-only logout. No GET/+page.svelte on purpose — logging out should
 * never happen from a plain link (avoids prefetch/crawler accidentally
 * logging users out), only from the form action below.
 */
export const actions: Actions = {
	default: async ({ locals, cookies }) => {
		if (locals.session) {
			await invalidateSession(locals.session.id);
		}
		cookies.delete('session', { path: '/' });
		throw redirect(303, '/');
	}
};
