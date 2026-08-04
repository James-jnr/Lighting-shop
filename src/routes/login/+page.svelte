<!--
  src/routes/login/+page.svelte
  Login / signup UI only — no auth logic wired up yet.
  Both actions currently just navigate straight to /products.
-->
<script lang="ts">
  let mode = $state<'login' | 'signup'>('login');
</script>



<!-- HTML -->
<svelte:head>
  <title>{mode === 'login' ? 'Log In' : 'Sign Up'} — Lūmen</title>
</svelte:head>

<section class="auth">
  <div class="card">
    <p class="eyebrow">Lūmen</p>
    <h1>{mode === 'login' ? 'Log In' : 'Create an Account'}</h1>

    <form>
      {#if mode === 'signup'}
        <label>
          <span>Name</span>
          <input type="text" placeholder="Your name" />
        </label>
      {/if}

      <label>
        <span>Email</span>
        <input type="email" placeholder="you@example.com" />
      </label>

      <label>
        <span>Password</span>
        <input type="password" placeholder="••••••••" />
      </label>

      <!--
        TODO: wire up real auth. For now this just sends the user
        straight to the products page, per current requirements.
      -->
      <a href="/products" class="btn-primary">
        {mode === 'login' ? 'Log In' : 'Sign Up'}
      </a>
    </form>

    <button class="toggle" onclick={() => (mode = mode === 'login' ? 'signup' : 'login')}>
      {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
    </button>
  </div>
</section>



<style>
  .auth {
    min-height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--background);
    color: var(--foreground);
    padding: var(--space-lg);
  }

  .card {
    width: 100%;
    max-width: 400px;
  }

  .eyebrow {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted-foreground);
    margin-bottom: var(--space-sm);
  }

  h1 {
    font-family: var(--font-display);
    font-style: italic;
    font-weight: 600;
    font-size: 2.25rem;
    line-height: 1.1;
    margin-bottom: var(--space-xl);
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
    letter-spacing: 0.1em;
    color: var(--muted-foreground);
  }

  input {
    background: transparent;
    border: none;
    border-bottom: 1px solid color-mix(in oklab, var(--foreground) 20%, transparent);
    padding: var(--space-sm) 0;
    color: var(--foreground);
    font-family: var(--font-body);
    font-size: 1rem;
  }

  input:focus {
    outline: none;
    border-bottom-color: var(--accent);
  }

  input::placeholder {
    color: color-mix(in oklab, var(--muted-foreground) 60%, transparent);
  }

  .btn-primary {
    text-align: center;
    background: var(--primary);
    color: var(--background);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 12px 32px;
    text-decoration: none;
    margin-top: var(--space-sm);
    transition: opacity 300ms ease;
  }

  .btn-primary:hover {
    opacity: 0.9;
  }

  .toggle {
    background: none;
    border: none;
    margin-top: var(--space-lg);
    font-family: var(--font-body);
    font-size: 0.875rem;
    color: var(--muted-foreground);
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
  }

  .toggle:hover {
    color: var(--foreground);
  }
</style>