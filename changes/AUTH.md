# Lūmen Authentication & Verification Architecture

> **Specification**: Self-Hosted "Lucia Auth" Roll-Your-Own Session Engine  
> **Framework & Runtime**: SvelteKit 2 (Svelte 5) + Bun (`bun:sqlite`) + Drizzle ORM  
> **Crypto Standard**: Web Crypto API (`crypto.subtle` & `crypto.getRandomValues`)

---

## 📌 Executive Overview

This project implements the modern **Lucia Auth Architecture** running natively on **Bun**. Instead of relying on deprecated third-party auth packages, session validation and email verification are implemented directly inside the codebase using standard **Web Crypto APIs**, **Drizzle ORM**, **`bun:sqlite`**, and **SvelteKit Server Hooks**.

This approach provides **100% code ownership**, **zero dependency bloat**, and **uncompromising security**.

---

## 🛠️ What Was Implemented

| File Path | Purpose / Responsibility |
| :--- | :--- |
| [`src/lib/server/schema.ts`](file:///Users/lil_kingstone/Dev_panda/lighting-shop/src/lib/server/schema.ts) | **Drizzle Schemas**: `userTable`, `sessionTable`, `emailVerificationCodeTable`, `productTable` + TypeScript types. |
| [`src/lib/server/db.ts`](file:///Users/lil_kingstone/Dev_panda/lighting-shop/src/lib/server/db.ts) | **Database Connection**: Initializes Drizzle ORM with Bun's native SQLite driver (`bun:sqlite`). |
| [`src/lib/server/auth.ts`](file:///Users/lil_kingstone/Dev_panda/lighting-shop/src/lib/server/auth.ts) | **Auth Engine**: Session token generation, SHA-256 database token hashing, sliding window expiration, session revocation, and PBKDF2 password hashing. |
| [`src/lib/server/email-verification.ts`](file:///Users/lil_kingstone/Dev_panda/lighting-shop/src/lib/server/email-verification.ts) | **Verification Engine**: 6-digit OTP code generation, 15-minute expiration checks, user `emailVerified` state updates, and email dispatch stub. |
| [`src/hooks.server.ts`](file:///Users/lil_kingstone/Dev_panda/lighting-shop/src/hooks.server.ts) | **SvelteKit Handle Hook**: Request interceptor that validates incoming session cookies and populates `event.locals.user` & `event.locals.session`. |
| [`src/app.d.ts`](file:///Users/lil_kingstone/Dev_panda/lighting-shop/src/app.d.ts) | **Type Declarations**: Extends `App.Locals` with `user: User | null` and `session: Session | null`. |

---

## 🔄 How It Works (Step-by-Step Flows)

### 1. User Registration & Email OTP Verification Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Route as SvelteKit Server Action
    participant Auth as auth.ts / email-verification.ts
    participant DB as bun:sqlite (Drizzle ORM)
    participant Email as Email Provider (Resend/SMTP)

    User->>Route: Submit Email & Password (Signup)
    Route->>Auth: hashPassword(password)
    Auth-->>Route: salt:hash string
    Route->>DB: Insert into userTable (emailVerified = false)
    Route->>Auth: generateEmailVerificationCode(userId, email)
    Auth->>DB: Insert 6-digit OTP into emailVerificationCodeTable (expires in 15m)
    Auth->>Email: sendVerificationEmail(email, code)
    Route-->>User: Redirect to /verify-email

    User->>Route: Enter 6-digit Code
    Route->>Auth: verifyEmailCode(user, code)
    Auth->>DB: Check matching unexpired code
    DB-->>Auth: Record valid
    Auth->>DB: Set user.emailVerified = true & Delete OTP Code
    Route-->>User: Verification Successful!
```

---

### 2. Login & Session Token Generation Flow

```mermaid
sequenceDiagram
    autonumber
    actor Client as User Browser
    participant Hook as hooks.server.ts
    participant Auth as auth.ts
    participant DB as bun:sqlite (Drizzle ORM)

    Client->>Auth: Submit Login Form (Email & Password)
    Auth->>DB: Query user by Email
    Auth->>Auth: verifyPassword(password, user.passwordHash)
    
    alt Password Valid
        Auth->>Auth: generateSessionToken() [Plaintext Token]
        Auth->>Auth: SHA-256 Hash of Token [Session ID]
        Auth->>DB: Insert into sessionTable (id=hash, userId, expiresAt=30 days)
        Auth-->>Client: Set HttpOnly Cookie "session=token"
    else Password Invalid
        Auth-->>Client: Return 400 Bad Credentials
    end
```

---

### 3. Request Interception & Sliding Window Session Renewal Flow

On **every request**, `hooks.server.ts` intercepts execution:

1. **Read Cookie**: Extracts `session` cookie token from request headers.
2. **SHA-256 Lookup**: Hashes the token to query `sessionTable` joined with `userTable`.
3. **Expiration Check**:
   - If `now >= expiresAt`: Deletes session from DB, clears cookie, sets `locals.user = null`.
4. **Sliding Window Renewal**:
   - If less than 15 days remain before expiration, extends `expiresAt` by another 30 days in the database and updates the browser cookie.
5. **Attach to Locals**: `event.locals.user` and `event.locals.session` become instantly accessible to all `+page.server.ts` load functions and server actions.

---

## 🛡️ Security Audit & Defense Mechanisms

1. **No Token Leakage (SHA-256 DB Hashing)**:
   - The browser receives a plain session token in an `HttpOnly` cookie.
   - The database **only stores the SHA-256 hash** of the token.
   - Even if your database is leaked or dumped, attackers **cannot spoof sessions** because SHA-256 is non-reversible.

2. **XSS & CSRF Mitigation**:
   - Cookies are configured with `HttpOnly` (JavaScript cannot read token, immune to XSS theft).
   - Cookies use `SameSite=Lax` and `Secure` (in production), preventing CSRF cross-site submission.

3. **Strong Password Storage**:
   - Passwords are hashed using **PBKDF2-SHA256** with a **16-byte cryptographically random salt** and **100,000 iterations**.

4. **Sliding Window Expiration**:
   - Inactive sessions expire automatically after 30 days. Active users remain logged in seamlessly without re-authenticating every few hours.

---

## 💻 How to Use in SvelteKit Routes

### Reading Authenticated User in `+page.server.ts`
```typescript
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// Require logged-in user
	if (!locals.user) {
		throw redirect(302, '/login');
	}

	// Require verified email
	if (!locals.user.emailVerified) {
		throw redirect(302, '/verify-email');
	}

	return {
		user: locals.user
	};
};
```

### Logout Action in `+page.server.ts`
```typescript
import { invalidateSession } from '$lib/server/auth';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	logout: async ({ locals, cookies }) => {
		if (!locals.session) {
			return fail(401);
		}
		// Revoke session in DB
		await invalidateSession(locals.session.id);
		// Clear cookie
		cookies.delete('session', { path: '/' });

		throw redirect(302, '/login');
	}
};
```
