<!-- src/lib/components/Button.svelte -->
<script lang="ts">
  interface Props {
    variant?: 'primary' | 'secondary';
    children: any;
    onclick?: () => void;
  }
  let { variant = 'primary', children, onclick }: Props = $props();
</script>

<button
  class="btn-{variant}"
  {onclick}
>
  {@render children()}
</button>

<style>
  .btn-primary,
  .btn-secondary {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 12px 32px;
  }
  .btn-primary {
    background: var(--primary);
    color: var(--background);
  }
  .btn-secondary {
    background: transparent;
    border: 1px solid var(--foreground);
    color: var(--foreground);
  }
</style>