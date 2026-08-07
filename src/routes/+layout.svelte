<script>
  import "/src/app.css"

  let { children, data } = $props();
</script>

<div class="min-h-screen bg-white text-stone-900">
  <nav class="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-stone-200">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <span class="text-xl font-medium tracking-tighter uppercase">Lūmen</span>
      <div class="hidden md:flex gap-6 text-sm uppercase tracking-widest text-stone-500">
        <a href="/products" class="hover:text-stone-900 transition-colors">Shop</a>
        <a href="/collections" class="hover:text-stone-900 transition-colors">Collections</a>
        <a href="/about" class="hover:text-stone-900 transition-colors">Atelier</a>
      </div>
      <div class="flex gap-6 items-center font-mono text-xs">
        <a href="/cart" class="flex items-center gap-2 group">
          <span>Cart</span>
          <span class="bg-stone-900 text-white px-1.5 py-0.5 rounded-full">0</span>
        </a>
        {#if data.user}
          <a href="/profile" class="hover:text-stone-600 transition-colors">{data.user.name}</a>
          <form method="POST" action="/logout">
            <button type="submit" class="hover:text-stone-600 transition-colors">Log Out</button>
          </form>
        {:else}
          <a href="/login" class="hover:text-stone-600 transition-colors">Log In</a>
        {/if}
      </div>
    </div>
  </nav>

<!-- </div> -->

  <main>
    {@render children()}
  </main>
</div>