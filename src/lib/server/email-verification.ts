import { eq, and } from 'drizzle-orm';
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
 * Example email dispatch helper stub.
 * Integrate with your preferred provider (e.g. Resend, Nodemailer, Postmark).
 */
export async function sendVerificationEmail(email: string, code: string): Promise<void> {
	console.log(`[Email Service Stub] Sending Verification OTP Code ${code} to ${email}`);
	// Example integration with Resend:
	// await resend.emails.send({
	//   from: 'Lūmen Atelier <no-reply@lumen-lighting.com>',
	//   to: email,
	//   subject: 'Verify your Lūmen account',
	//   html: `<p>Your 6-digit verification code is: <strong>${code}</strong>. It expires in 15 minutes.</p>`
	// });
}
