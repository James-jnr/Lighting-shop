import { eq, and } from 'drizzle-orm';
import { env } from '$env/dynamic/private';
import { Resend } from 'resend';
import { db } from './db';
import { emailVerificationCodeTable, userTable, type User } from './schema';

/**
 * ============================================================================
 * EMAIL VERIFICATION & OTP ENGINE
 * Handles generation, expiration, and validation of 6-digit email verification codes.
 * ============================================================================
 */

/**
 * Generates a 6-digit numeric verification code for a user and saves it to the database.
 * Deletes any existing pending codes for the same user first.
 *
 * @param userId - Target user's primary key ID
 * @param email - Target user's email address
 * @returns Generated 6-digit code string
 */
export async function generateEmailVerificationCode(userId: string, email: string): Promise<string> {
	// Step 1: Delete prior pending verification codes for this user
	await db
		.delete(emailVerificationCodeTable)
		.where(eq(emailVerificationCodeTable.userId, userId));

	// Step 2: Generate 6-digit OTP code using crypto
	const array = new Uint32Array(1);
	crypto.getRandomValues(array);
	const code = (100000 + (array[0] % 900000)).toString();

	// Step 3: Insert new code into DB with a 15-minute expiration window
	const fifteenMinutesInMs = 1000 * 60 * 15;
	await db.insert(emailVerificationCodeTable).values({
		id: crypto.randomUUID(),
		userId,
		email,
		code,
		expiresAt: new Date(Date.now() + fifteenMinutesInMs)
	});

	return code;
}

/**
 * Verifies an OTP code submitted by the user.
 * - If code matches and is unexpired: sets `user.emailVerified = true` and deletes code.
 * - If invalid or expired: returns `false`.
 *
 * @param user - User object attempting verification
 * @param code - 6-digit OTP code entered by the user
 * @returns boolean indicating verification success
 */
export async function verifyEmailCode(user: User, code: string): Promise<boolean> {
	// Query for matching userId and code record
	const records = await db
		.select()
		.from(emailVerificationCodeTable)
		.where(
			and(
				eq(emailVerificationCodeTable.userId, user.id),
				eq(emailVerificationCodeTable.code, code)
			)
		);

	if (records.length === 0) {
		return false; // Code not found or mismatch
	}

	const verificationRecord = records[0];

	// Check if the code has expired
	if (Date.now() >= verificationRecord.expiresAt.getTime()) {
		// Clean up expired record
		await db
			.delete(emailVerificationCodeTable)
			.where(eq(emailVerificationCodeTable.id, verificationRecord.id));
		return false;
	}

	// Update user record: Set emailVerified to true
	await db
		.update(userTable)
		.set({ emailVerified: true })
		.where(eq(userTable.id, user.id));

	// Clean up consumed verification code
	await db
		.delete(emailVerificationCodeTable)
		.where(eq(emailVerificationCodeTable.id, verificationRecord.id));

	return true;
}

/**
 * Sends the verification OTP by email via Resend.
 *
 * Falls back to logging the code to the console if RESEND_API_KEY isn't
 * configured — so local dev/testing never breaks just because someone
 * hasn't set up an API key yet. In production this should always have
 * a key set; consider throwing instead of falling back if you want to
 * guarantee that.
 */
export async function sendVerificationEmail(email: string, code: string): Promise<void> {
	const { RESEND_API_KEY, EMAIL_FROM } = env;

	if (!RESEND_API_KEY) {
		console.warn(
			`[email-verification] RESEND_API_KEY not set — printing code instead of emailing it.\n` +
				`[Email Service Stub] Verification OTP ${code} for ${email}`
		);
		return;
	}

	const resend = new Resend(RESEND_API_KEY);

	const { error } = await resend.emails.send({
		from: EMAIL_FROM || 'Lūmen Atelier <onboarding@resend.dev>',
		to: email,
		subject: 'Verify your Lūmen account',
		html: `
			<div style="font-family: sans-serif; max-width: 420px; margin: 0 auto;">
				<p>Your Lūmen verification code is:</p>
				<p style="font-size: 32px; font-weight: 700; letter-spacing: 4px;">${code}</p>
				<p style="color: #666; font-size: 13px;">This code expires in 15 minutes. If you didn't request this, you can ignore this email.</p>
			</div>
		`
	});

	if (error) {
		// Don't silently swallow send failures — surface them so the register
		// action fails loudly instead of leaving a user stuck with a code
		// that never arrived.
		console.error('[email-verification] Resend send failed:', error);
		throw new Error('Failed to send verification email.');
	}
}