<!--
  src/routes/profile/+page.svelte
  User profile & account details page — Cream Canvas Light Theme matching main branch & DESIGN_GUIDELINES.md.
-->
<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let user = $derived(data.user);
</script>

<svelte:head>
  <title>Your Profile — Lūmen</title>
</svelte:head>

<section class="profile-screen">
  <div class="profile-card">
    <div class="header">
      <span class="eyebrow">Client Account</span>
      <h1>{user.name}</h1>
      <p class="email-sub">{user.email}</p>
    </div>

    {#if user.role === 'admin'}
      <div class="admin-banner">
        <div>
          <span class="badge">ADMIN ATELIER ACCESS</span>
          <p>You hold administrator privileges for the Lūmen store & inventory console.</p>
        </div>
        <a href="/admin" class="admin-btn">Launch Admin Dashboard ↗</a>
      </div>
    {/if}

    <div class="info-grid">
      <div class="info-item">
        <span class="label">Full Name</span>
        <span class="value">{user.name}</span>
      </div>

      <div class="info-item">
        <span class="label">Email Address</span>
        <span class="value mono">{user.email}</span>
      </div>

      <div class="info-item">
        <span class="label">Email Verification</span>
        <span class="value">
          {#if user.emailVerified}
            <span class="status verified">✓ Verified</span>
          {:else}
            <span class="status pending">Pending Verification</span>
          {/if}
        </span>
      </div>

      <div class="info-item">
        <span class="label">Account Role</span>
        <span class="value mono uppercase">{user.role}</span>
      </div>
    </div>

    <div class="actions">
      <form method="POST" action="/logout">
        <button type="submit" class="logout-btn">Log Out</button>
      </form>
      <a href="/products" class="back-link">Return to Shop ↗</a>
    </div>
  </div>
</section>

<style>
  .profile-screen {
    min-height: calc(100vh - 64px);
    background: var(--background, #f9f3e6);
    color: var(--foreground, #221812);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 48px 24px;
    box-sizing: border-box;
  }

  .profile-card {
    width: 100%;
    max-width: 520px;
    background: #ffffff;
    border: 1px solid rgba(34, 24, 18, 0.12);
    padding: 40px;
    display: flex;
    flex-direction: column;
    gap: 32px;
    box-sizing: border-box;
    box-shadow: 0 4px 20px rgba(34, 24, 18, 0.05);
  }

  .eyebrow {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.6875rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--accent, #f6922e);
    display: block;
    margin-bottom: 4px;
  }

  h1 {
    font-family: var(--font-display, 'Playfair Display', serif);
    font-style: italic;
    font-size: 2.25rem;
    margin: 0 0 4px;
  }

  .email-sub {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.8125rem;
    color: var(--muted-foreground, #625245);
    margin: 0;
  }

  .admin-banner {
    background: var(--secondary, #ece3d6);
    border: 1px solid rgba(34, 24, 18, 0.15);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .badge {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #c05c00;
  }

  .admin-banner p {
    font-size: 0.8125rem;
    margin: 4px 0 0;
    color: var(--foreground, #221812);
  }

  .admin-btn {
    display: inline-block;
    background: var(--primary, #221812);
    color: var(--background, #f9f3e6);
    text-decoration: none;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    padding: 10px 16px;
    text-align: center;
    transition: opacity 150ms ease;
  }

  .admin-btn:hover {
    opacity: 0.9;
  }

  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    border-top: 1px solid rgba(34, 24, 18, 0.1);
    border-bottom: 1px solid rgba(34, 24, 18, 0.1);
    padding: 24px 0;
  }

  .info-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .label {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground, #625245);
  }

  .value {
    font-size: 0.875rem;
    color: var(--foreground, #221812);
  }

  .mono { font-family: var(--font-mono, 'JetBrains Mono', monospace); }
  .uppercase { text-transform: uppercase; }

  .status.verified {
    color: #276749;
    font-weight: 500;
  }

  .status.pending {
    color: #c05c00;
    font-weight: 500;
  }

  .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .logout-btn {
    background: transparent;
    border: 1px solid rgba(34, 24, 18, 0.25);
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    padding: 8px 16px;
    cursor: pointer;
  }

  .logout-btn:hover {
    background: var(--foreground, #221812);
    color: var(--background, #f9f3e6);
  }

  .back-link {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    color: var(--accent, #f6922e);
    text-decoration: none;
  }
</style>
