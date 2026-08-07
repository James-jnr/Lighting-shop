<!--
  src/routes/verify-email/+page.svelte
  6-digit OTP entry — same dark visual language as /login.
-->
<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();
  let submitting = $state(false);
</script>

<svelte:head>
  <title>Verify Email — Lūmen</title>
</svelte:head>

<section class="auth-screen">
  <div class="card">
    <p class="eyebrow">Lūmen</p>
    <h1>Check your email</h1>
    <p class="hint">
      We sent a 6-digit code to <strong>{data.email}</strong>. Enter it below to verify your account.
    </p>

    {#if form?.error}
      <p class="form-error" role="alert">{form.error}</p>
    {/if}
    {#if form?.resent}
      <p class="form-success" role="status">A new code is on its way.</p>
    {/if}

    <form
      method="POST"
      use:enhance={() => {
        submitting = true;
        return async ({ update }) => {
          await update();
          submitting = false;
        };
      }}
    >
      <label>
        <span>Verification code</span>
        <input
          name="code"
          inputmode="numeric"
          pattern="[0-9]{6}"
          maxlength="6"
          placeholder="000000"
          autocomplete="one-time-code"
          required
        />
      </label>

      <button type="submit" class="submit-btn" disabled={submitting}>
        {submitting ? '···' : 'Verify'}
      </button>
    </form>

    <form method="POST" action="?/resend">
      <button type="submit" class="resend">Didn't get it? Resend code</button>
    </form>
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

  .card {
    width: 100%;
    max-width: 360px;
    color: #f5f2ea;
  }

  .eyebrow {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(245, 242, 234, 0.5);
    margin-bottom: var(--space-sm);
  }

  h1 {
    font-family: var(--font-display);
    font-style: italic;
    font-weight: 600;
    font-size: 2rem;
    margin: 0 0 var(--space-sm);
  }

  .hint {
    font-size: 0.875rem;
    color: rgba(245, 242, 234, 0.6);
    margin: 0 0 var(--space-xl);
    line-height: 1.5;
  }

  .form-error {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: #f6922e;
    margin: 0 0 var(--space-md);
  }

  .form-success {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: #9ae6b4;
    margin: 0 0 var(--space-md);
  }

  form {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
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
    font-family: var(--font-mono);
    font-size: 1.25rem;
    letter-spacing: 0.3em;
  }

  input:focus {
    outline: none;
    border-bottom-color: #f6922e;
  }

  .submit-btn {
    text-align: center;
    background: #f5f2ea;
    color: #0a0a0a;
    border: none;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 12px 32px;
    cursor: pointer;
    transition: opacity 200ms ease;
  }

  .submit-btn:hover:not(:disabled) {
    opacity: 0.9;
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: default;
  }

  .resend {
    background: none;
    border: none;
    margin-top: -0.5rem;
    font-size: 0.8rem;
    color: rgba(245, 242, 234, 0.5);
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
  }

  .resend:hover {
    color: #f5f2ea;
  }
</style>
