import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	// Guard: Must be authenticated AND have role === 'admin'
	if (!locals.user) {
		throw redirect(303, '/login');
	}

	if (locals.user.role !== 'admin') {
		throw redirect(303, '/login?error=unauthorized');
	}

	return {
		user: locals.user
	};
};
