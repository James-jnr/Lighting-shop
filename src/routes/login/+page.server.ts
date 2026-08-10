import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { dev } from '$app/environment';
import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { userTable } from '$lib/server/schema';
import {
	createSession,
	generateSessionToken,
	hashPassword,
	verifyPassword
} from '$lib/server/auth';
import { generateEmailVerificationCode, sendVerificationEmail } from '$lib/server/email-verification';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** If you're already logged in, /login has nothing to do — send you onward. */
export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) {
		throw redirect(303, '/products');
	}
	return {};
};

export const actions: Actions = {
	/**
	 * ?/login — verifies credentials, creates a session, sets the cookie.
	 */
	login: async ({ request, cookies }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim().toLowerCase();
		const password = String(form.get('password') ?? '');
		const remember = form.get('remember') === 'on';

		if (!email || !password) {
			return fail(400, { mode: 'login', error: 'Enter your email and password.', email });
		}

		const [user] = await db.select().from(userTable).where(eq(userTable.email, email));

		// Same generic error whether the email doesn't exist, the account is
		// OAuth-only (no password set), or the password is wrong — don't leak
		// which one it was.
		if (!user || !user.passwordHash || !(await verifyPassword(password, user.passwordHash))) {
			return fail(400, { mode: 'login', error: 'Incorrect email or password.', email });
		}

		const token = generateSessionToken();
		const session = await createSession(token, user.id);

		cookies.set('session', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			// "Remember me" unchecked -> session cookie (cleared when the browser closes).
			// Checked -> persists until the session's real expiry (30 days, per auth.ts).
			expires: remember ? session.expiresAt : undefined
		});

		throw redirect(303, '/products');
	},

	/**
	 * ?/register — creates the account (unverified), fires the OTP email,
	 * and sends the user to /verify-email. No session/cookie yet — we don't
	 * log people in until their email is confirmed.
	 */
	register: async ({ request, cookies }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const email = String(form.get('email') ?? '').trim().toLowerCase();
		const password = String(form.get('password') ?? '');

		if (!name) {
			return fail(400, { mode: 'signup', error: 'Enter your name.', name, email });
		}
		if (!EMAIL_RE.test(email)) {
			return fail(400, { mode: 'signup', error: 'Enter a valid email address.', name, email });
		}
		if (password.length < 8) {
			return fail(400, {
				mode: 'signup',
				error: 'Password must be at least 8 characters.',
				name,
				email
			});
		}

		const [existing] = await db.select().from(userTable).where(eq(userTable.email, email));
		if (existing) {
			return fail(400, { mode: 'signup', error: 'An account with that email already exists.', name, email });
		}

		const passwordHash = await hashPassword(password);
		const userId = crypto.randomUUID();

		await db.insert(userTable).values({
			id: userId,
			name,
			email,
			passwordHash,
			emailVerified: false
		});

		const code = await generateEmailVerificationCode(userId, email);
		try {
			await sendVerificationEmail(email, code);
		} catch {
			// Account + code exist either way — don't strand the user on a 500.
			// They land on /verify-email and can hit "Resend code" once the
			// email issue (e.g. missing RESEND_API_KEY) is sorted.
		}

		// Short-lived, httpOnly cookie so /verify-email knows who it's checking a
		// code for — without putting a raw user ID in the URL/browser history.
		cookies.set('pending_verification', userId, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			maxAge: 60 * 15 // matches the 15-minute OTP expiry
		});

		throw redirect(303, '/verify-email');
	}
};