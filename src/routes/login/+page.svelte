<!--
  src/routes/login/+page.svelte
  Split-panel login / register screen (Golden Suisse–style dark UI).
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
   if (form?.mode) mode = form.mode;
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
  <div class="frame">
    <!-- Left panel: brand + decorative mark -->
    <div class="brand-panel">
      <p class="brand-mark">Lūmen<span>°</span></p>

      <svg class="glyph" viewBox="0 0 100 100" aria-hidden="true">
        <line x1="50" y1="8" x2="50" y2="92" />
        <line x1="8" y1="50" x2="92" y2="50" />
        <line x1="20" y1="20" x2="80" y2="80" />
        <line x1="80" y1="20" x2="20" y2="80" />
      </svg>

      <p class="brand-footer">© Lūmen {new Date().getFullYear()}. All rights reserved.</p>
    </div>

    <!-- Right panel: form -->
    <div class="form-panel">
      <button type="button" class="mode-link" onclick={toggleMode}>
        {mode === 'login' ? 'Create an account' : 'Already have an account?'}
      </button>

      <div class="form-body">
        <h1>{mode === 'login' ? 'Login' : 'Create Account'}</h1>

        {#if form?.error}
          <p class="form-error" role="alert">{form.error}</p>
        {:else if oauthError === 'oauth_failed'}
          <p class="form-error" role="alert">That sign-in attempt didn't go through. Try again.</p>
        {:else if oauthError === 'no_verified_email'}
          <p class="form-error" role="alert">Your GitHub account has no verified email — verify one on GitHub and try again.</p>
        {/if}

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

          <div class="field-row">
            <label>
              <span>Email</span>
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
              <div class="password-input">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autocomplete={mode === 'login' ? 'current-password' : 'new-password'}
                  minlength={mode === 'signup' ? 8 : undefined}
                  required
                />
                <button
                  type="button"
                  class="peek"
                  onclick={() => (showPassword = !showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </label>
          </div>

          {#if mode === 'login'}
            <div class="row-between">
              <label class="remember">
                <input name="remember" type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="/forgot-password" class="forgot">Forgot?</a>
            </div>
          {/if}

          <button type="submit" class="submit-btn" disabled={submitting}>
            {submitting ? '···' : mode === 'login' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div class="divider"><span>or</span></div>

        <div class="oauth-row">
          <a href="/login/google" class="oauth-btn" data-provider="google">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.56 2.7-3.87 2.7-6.62Z"/><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.95v2.33A9 9 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.03l3-2.33Z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.97l3 2.33C4.66 5.17 6.65 3.58 9 3.58Z"/></svg>
            <span>Continue with Google</span>
          </a>
          <a href="/login/github" class="oauth-btn" data-provider="github">
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
            <span>Continue with GitHub</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .auth-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0a0a0a;
    padding: var(--space-xl) var(--space-md);
  }

  .frame {
    width: 100%;
    max-width: 960px;
    aspect-ratio: 16 / 10;
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: #050505;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.6);
  }

  /* ---------- Left / brand panel ---------- */
  .brand-panel {
    position: relative;
    background: #050505;
    border-right: 1px solid rgba(255, 255, 255, 0.06);
    padding: var(--space-xl);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .brand-mark {
    font-family: var(--font-display);
    font-style: italic;
    font-size: 1.1rem;
    color: #f5f2ea;
    margin: 0;
  }

  .brand-mark span {
    font-style: normal;
  }

  .glyph {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90px;
    height: 90px;
    opacity: 0.9;
  }

  .glyph line {
    stroke: #f5f2ea;
    stroke-width: 2.5;
    stroke-linecap: round;
  }

  .brand-footer {
    font-family: var(--font-mono);
    font-size: 0.625rem;
    letter-spacing: 0.05em;
    color: rgba(245, 242, 234, 0.4);
    margin: 0;
  }

  /* ---------- Right / form panel ---------- */
  .form-panel {
    position: relative;
    background: #111111;
    padding: var(--space-xl);
    display: flex;
    flex-direction: column;
  }

  .mode-link {
    align-self: flex-end;
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: rgba(245, 242, 234, 0.55);
    transition: color 200ms ease;
  }

  .mode-link:hover {
    color: #f5f2ea;
  }

  .form-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 340px;
  }

  h1 {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 2.5rem;
    color: #f5f2ea;
    margin: 0 0 var(--space-lg);
  }

  .form-error {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: #f6922e;
    margin: 0 0 var(--space-md);
  }

  form {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
  }

  .field-row {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
  }

  @media (min-width: 480px) {
    .field-row {
      flex-direction: row;
    }
    .field-row label {
      flex: 1;
      min-width: 0;
    }
  }

  label {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  label span {
    font-family: var(--font-mono);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: rgba(245, 242, 234, 0.5);
  }

  input {
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(245, 242, 234, 0.18);
    padding: var(--space-sm) 0;
    color: #f5f2ea;
    font-family: var(--font-sans);
    font-size: 0.9rem;
    width: 100%;
  }

  input:focus {
    outline: none;
    border-bottom-color: #f6922e;
  }

  input::placeholder {
    color: rgba(245, 242, 234, 0.3);
  }

  .password-input {
    position: relative;
    display: flex;
    align-items: center;
  }

  .password-input input {
    padding-right: 1.5rem;
  }

  .peek {
    position: absolute;
    right: 0;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.8rem;
    line-height: 1;
    opacity: 0.6;
  }

  .peek:hover {
    opacity: 1;
  }

  .row-between {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 0.7rem;
  }

  .remember {
    flex-direction: row;
    align-items: center;
    gap: var(--space-xs);
    color: rgba(245, 242, 234, 0.6);
  }

  .remember input {
    width: auto;
    accent-color: #f6922e;
  }

  .forgot {
    color: rgba(245, 242, 234, 0.6);
    text-decoration: none;
  }

  .forgot:hover {
    color: #f5f2ea;
    text-decoration: underline;
  }

  .submit-btn {
    align-self: flex-end;
    margin-top: var(--space-md);
    width: 96px;
    height: 96px;
    border-radius: 50%;
    border: none;
    background: #f5f2ea;
    color: #0a0a0a;
    font-family: var(--font-mono);
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: transform 200ms ease, opacity 200ms ease;
  }

  .submit-btn:hover:not(:disabled) {
    transform: scale(1.04);
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: default;
  }

  .divider {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    margin: var(--space-lg) 0;
    color: rgba(245, 242, 234, 0.35);
    font-family: var(--font-mono);
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(245, 242, 234, 0.12);
  }

  .oauth-row {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .oauth-btn {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding: 10px 14px;
    border: 1px solid rgba(245, 242, 234, 0.18);
    border-radius: 8px;
    background: transparent;
    color: #f5f2ea;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    text-decoration: none;
    transition: background 200ms ease, border-color 200ms ease;
  }

  .oauth-btn:hover {
    background: rgba(245, 242, 234, 0.06);
    border-color: rgba(245, 242, 234, 0.3);
  }

  .oauth-btn svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    .frame {
      grid-template-columns: 1fr;
      aspect-ratio: auto;
    }
    .brand-panel {
      display: none;
    }
    .form-panel {
      padding: var(--space-xl) var(--space-lg);
    }
  }
</style>