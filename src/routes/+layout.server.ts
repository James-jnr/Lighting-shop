import type { LayoutServerLoad } from './$types';

/**
 * ============================================================================
 * ROOT LAYOUT LOAD
 * Runs on every request. Passes the authenticated user (already resolved by
 * hooks.server.ts) down to +layout.svelte and every page, so the nav can
 * show "Login" vs the signed-in member's name without an extra DB call.
 * ============================================================================
 */
export const load: LayoutServerLoad = async ({ locals }) => {
	return {
		user: locals.user
			? {
					id: locals.user.id,
					name: locals.user.name,
					email: locals.user.email,
					role: locals.user.role,
					emailVerified: locals.user.emailVerified
			  }
			: null
	};
};
