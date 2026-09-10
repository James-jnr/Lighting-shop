import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { dev } from '$app/environment';
import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { userTable } from '$lib/server/schema';
import { createSession, generateSessionToken } from '$lib/server/auth';
import { generateEmailVerificationCode, sendVerificationEmail, verifyEmailCode } from '$lib/server/email-verification';

/** Reads the pending user set by the register action; bounces back to /login if it's gone/expired. */
async function getPendingUser(cookies: import('@sveltejs/kit').Cookies) {
	const userId = cookies.get('pending_verification');
	if (!userId) return null;

	const [user] = await db.select().from(userTable).where(eq(userTable.id, userId));
	return user ?? null;
}

export const load: PageServerLoad = async ({ cookies, locals }) => {
	if (locals.user) {
		throw redirect(303, '/products');
	}

	const user = await getPendingUser(cookies);
	if (!user) {
		throw redirect(303, '/login');
	}

	return { email: user.email };
};

export const actions: Actions = {
	verify: async ({ request, cookies }) => {
		const user = await getPendingUser(cookies);
		if (!user) {
			throw redirect(303, '/login');
		}

		const form = await request.formData();
		const rawCode = String(form.get('code') ?? '');
		const code = rawCode.replace(/\D/g, '').trim();

		if (!/^\d{6}$/.test(code)) {
			return fail(400, { error: 'Enter the 6-digit code from your email.' });
		}

		const valid = await verifyEmailCode(user, code);
		if (!valid) {
			return fail(400, { error: 'That code is invalid or has expired.' });
		}

		cookies.delete('pending_verification', { path: '/' });

		// Verified — log them straight in.
		const token = generateSessionToken();
		const session = await createSession(token, user.id);
		cookies.set('session', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			expires: session.expiresAt
		});

		throw redirect(303, '/products');
	},

	resend: async ({ cookies }) => {
		const user = await getPendingUser(cookies);
		if (!user) {
			throw redirect(303, '/login');
		}

		const code = await generateEmailVerificationCode(user.id, user.email);
		try {
			await sendVerificationEmail(user.email, code);
		} catch {
			return fail(502, { error: "Couldn't send the email right now — try again in a moment." });
		}

		return { resent: true };
	}
};