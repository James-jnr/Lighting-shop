<!--
  src/routes/login/+page.svelte
  Lūmen Login & Registration screen — Light Cream Canvas design matching main branch & DESIGN_GUIDELINES.md.
  Wired to real form actions in +page.server.ts (?/login, ?/register).
-->
<script lang="ts">
  import { page } from '$app/state';
  import { enhance } from '$app/forms';
  import type { ActionData } from './$types';

  let { form }: { form: ActionData } = $props();

  // Start in whichever mode the last failed submission was for, else login.
  let mode = $state<'login' | 'signup'>('login');
  
  $effect(() => {
    if (form?.mode === 'login' || form?.mode === 'signup') mode = form.mode;
  });

  let showPassword = $state(false);
  let submitting = $state(false);

  const oauthError = $derived(page.url.searchParams.get('error'));

  function toggleMode() {
    mode = mode === 'login' ? 'signup' : 'login';
    showPassword = false;
  }
</script>

<svelte:head>
  <title>{mode === 'login' ? 'Log In' : 'Create an Account'} — Lūmen</title>
</svelte:head>

<section class="auth-screen">
  <div class="auth-card">
    <h1>{mode === 'login' ? 'Log In' : 'Create an Account'}</h1>

    {#if form?.error}
      <p class="form-alert error" role="alert">{form.error}</p>
    {:else if oauthError === 'google_not_configured'}
      <p class="form-alert error" role="alert">Google sign-in is not configured yet. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env file.</p>
    {:else if oauthError === 'github_not_configured'}
      <p class="form-alert error" role="alert">GitHub sign-in is not configured yet. Set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in your .env file.</p>
    {:else if oauthError === 'oauth_failed'}
      <p class="form-alert error" role="alert">That sign-in attempt didn't go through. Please try again.</p>
    {:else if oauthError === 'no_verified_email'}
      <p class="form-alert error" role="alert">Your GitHub account has no verified email — verify one on GitHub and try again.</p>
    {/if}

    <!-- Social Sign In Buttons -->
    <div class="social-grid">
      <a href="/login/google" class="social-btn">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z"/>
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
          <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12.5s.7 2.8 1.9 5.2l3.7-2.9z"/>
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 17C3.7 20.7 7.5 24 12 24z"/>
        </svg>
        <span>Google</span>
      </a>

      <a href="/login/github" class="social-btn">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
        <span>GitHub</span>
      </a>
    </div>

    <div class="divider">
      <span>or continue with email</span>
    </div>

    <!-- Email Auth Form -->
    <form
      method="POST"
      action={mode === 'login' ? '?/login' : '?/register'}
      use:enhance={() => {
        submitting = true;
        return async ({ update }) => {
          await update();
          submitting = false;
        };
      }}
    >
      {#if mode === 'signup'}
        <label>
          <span>Name</span>
          <input name="name" type="text" placeholder="Your name" value={form?.name ?? ''} required />
        </label>
      {/if}

      <label>
        <span>Email Address</span>
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form?.email ?? ''}
          autocomplete="email"
          required
        />
      </label>

      <label>
        <span>Password</span>
        <div class="password-row">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            autocomplete={mode === 'login' ? 'current-password' : 'new-password'}
            required
          />
          <button
            type="button"
            class="eye-toggle"
            onclick={() => (showPassword = !showPassword)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </label>

      {#if mode === 'login'}
        <div class="remember-row">
          <label class="checkbox-label">
            <input type="checkbox" name="remember" />
            <span>Remember me on this device</span>
          </label>
        </div>
      {/if}

      <button type="submit" class="btn-primary" disabled={submitting}>
        {submitting ? 'Processing...' : mode === 'login' ? 'Log In' : 'Create Account'}
      </button>
    </form>

    <button type="button" class="toggle-btn" onclick={toggleMode}>
      {mode === 'login' ? "Don't have an account? Create one" : 'Already have an account? Log in'}
    </button>
  </div>
</section>

<style>
  .auth-screen {
    min-height: calc(100vh - 64px);
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--background, #f9f3e6);
    color: var(--foreground, #221812);
    padding: var(--space-xl, 32px) var(--space-md, 16px);
    box-sizing: border-box;
  }

  .auth-card {
    width: 100%;
    max-width: 420px;
  }

  .eyebrow {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted-foreground, #625245);
    margin-bottom: 8px;
  }

  h1 {
    font-family: var(--font-display, 'Playfair Display', serif);
    font-style: italic;
    font-weight: 600;
    font-size: 2.25rem;
    line-height: 1.1;
    color: var(--foreground, #221812);
    margin: 0 0 28px;
  }

  .form-alert {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    padding: 10px 14px;
    margin-bottom: 20px;
    border-radius: 2px;
  }

  .form-alert.error {
    background: rgba(246, 70, 70, 0.1);
    color: #c53030;
    border: 1px solid rgba(246, 70, 70, 0.25);
  }

  .social-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 24px;
  }

  .social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 16px;
    background: transparent;
    border: 1px solid rgba(34, 24, 18, 0.2);
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    text-decoration: none;
    transition: background 200ms ease, border-color 200ms ease;
  }

  .social-btn:hover {
    background: rgba(34, 24, 18, 0.05);
    border-color: var(--foreground, #221812);
  }

  .icon {
    width: 16px;
    height: 16px;
  }

  .divider {
    display: flex;
    align-items: center;
    text-align: center;
    margin: 24px 0;
    color: var(--muted-foreground, #625245);
  }

  .divider::before, .divider::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid rgba(34, 24, 18, 0.15);
  }

  .divider span {
    padding: 0 12px;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  label span {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground, #625245);
  }

  input[type="text"],
  input[type="email"],
  input[type="password"] {
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(34, 24, 18, 0.2);
    padding: 8px 0;
    color: var(--foreground, #221812);
    font-family: var(--font-sans, 'Inter', sans-serif);
    font-size: 1rem;
    border-radius: 0;
  }

  input:focus {
    outline: none;
    border-bottom-color: var(--accent, #f6922e);
  }

  .password-row {
    display: flex;
    align-items: center;
    border-bottom: 1px solid rgba(34, 24, 18, 0.2);
  }

  .password-row input {
    flex: 1;
    border-bottom: none;
  }

  .password-row:focus-within {
    border-bottom-color: var(--accent, #f6922e);
  }

  .eye-toggle {
    background: none;
    border: none;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.6875rem;
    text-transform: uppercase;
    color: var(--muted-foreground, #625245);
    cursor: pointer;
    padding: 0 4px;
  }

  .eye-toggle:hover {
    color: var(--foreground, #221812);
  }

  .remember-row {
    display: flex;
    align-items: center;
    margin-top: -4px;
  }

  .checkbox-label {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  .checkbox-label span {
    font-size: 0.75rem;
    text-transform: none;
  }

  .btn-primary {
    text-align: center;
    background: var(--primary, #221812);
    color: var(--background, #f9f3e6);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 12px 32px;
    border: none;
    cursor: pointer;
    margin-top: 8px;
    transition: opacity 300ms ease;
  }

  .btn-primary:hover:not(:disabled) {
    opacity: 0.9;
  }

  .btn-primary:disabled {
    opacity: 0.6;
    cursor: default;
  }

  .toggle-btn {
    background: none;
    border: none;
    margin-top: 24px;
    font-family: var(--font-sans, 'Inter', sans-serif);
    font-size: 0.875rem;
    color: var(--muted-foreground, #625245);
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
    width: 100%;
    text-align: center;
  }

  .toggle-btn:hover {
    color: var(--foreground, #221812);
  }
</style>