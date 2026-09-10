<!--
  src/routes/verify-email/+page.svelte
  6-digit OTP entry — Cream Canvas light theme matching main branch.
-->
<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();
  let submitting = $state(false);
  let code = $state('');

  function handleInput(e: Event) {
    const target = e.target as HTMLInputElement;
    code = target.value.replace(/\D/g, '').slice(0, 6);
  }
</script>

<svelte:head>
  <title>Verify Email — Lūmen</title>
</svelte:head>

<section class="auth-screen">
  <div class="auth-card">
    <p class="eyebrow">Lūmen° Atelier</p>
    <h1>Check your email</h1>
    <p class="hint">
      We sent a 6-digit code to <strong>{data.email}</strong>. Enter it below to verify your account.
    </p>

    {#if form?.error}
      <p class="form-alert error" role="alert">{form.error}</p>
    {/if}
    {#if form?.resent}
      <p class="form-alert success" role="status">A new code has been sent to your email.</p>
    {/if}

    <form
      method="POST"
      action="?/verify"
      use:enhance={() => {
        submitting = true;
        return async ({ update }) => {
          await update();
          submitting = false;
        };
      }}
    >
      <label>
        <span>Verification Code</span>
        <input
          name="code"
          type="text"
          inputmode="numeric"
          bind:value={code}
          oninput={handleInput}
          maxlength="6"
          placeholder="000000"
          autocomplete="one-time-code"
          required
        />
      </label>

      <button type="submit" class="btn-primary" disabled={submitting}>
        {submitting ? 'Verifying...' : 'Verify Email'}
      </button>
    </form>

    <form method="POST" action="?/resend" class="resend-form">
      <button type="submit" class="resend-btn">Didn't get it? Resend code</button>
    </form>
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
    max-width: 380px;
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
    margin: 0 0 12px;
  }

  .hint {
    font-size: 0.875rem;
    color: var(--muted-foreground, #625245);
    margin: 0 0 24px;
    line-height: 1.5;
  }

  .form-alert {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    padding: 10px 14px;
    margin-bottom: 20px;
  }

  .form-alert.error {
    background: rgba(246, 70, 70, 0.1);
    color: #c53030;
    border: 1px solid rgba(246, 70, 70, 0.25);
  }

  .form-alert.success {
    background: rgba(46, 246, 146, 0.15);
    color: #276749;
    border: 1px solid rgba(46, 246, 146, 0.3);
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

  input {
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(34, 24, 18, 0.2);
    padding: 10px 0;
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 1.5rem;
    letter-spacing: 0.3em;
  }

  input:focus {
    outline: none;
    border-bottom-color: var(--accent, #f6922e);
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

  .resend-form {
    margin-top: 16px;
  }

  .resend-btn {
    background: none;
    border: none;
    font-family: var(--font-sans, 'Inter', sans-serif);
    font-size: 0.8125rem;
    color: var(--muted-foreground, #625245);
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
    width: 100%;
    text-align: center;
  }

  .resend-btn:hover {
    color: var(--foreground, #221812);
  }
</style>
