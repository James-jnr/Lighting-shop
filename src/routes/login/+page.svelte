<!--
  src/routes/login/+page.svelte
  Split-panel login / register screen (Golden Suisse–style dark UI).
  Wired to real form actions in +page.server.ts (?/login, ?/register).
-->
<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ActionData } from './$types';

  let { form }: { form: ActionData } = $props();

  // Start in whichever mode the last failed submission was for, else login.
  let mode = $state<'login' | 'signup'>(form?.mode === 'signup' ? 'signup' : 'login');
  let showPassword = $state(false);
  let submitting = $state(false);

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
