
<script>
  import ProductCard from '$lib/components/ProductCard.svelte';
  import { products } from '$lib/products.js';
</script>



<section class="max-w-3xl mx-auto text-center px-6 pt-24 pb-16">
  <h1 class="font-display italic text-6xl md:text-7xl leading-[0.9] mb-6">
    Atmosphere <br /> by Design
  </h1>
  <p class="text-stone-500 mb-8">
    Sculptural lighting objects that master the physics of light.
  </p>
  <a href="/products"
    class="inline-block border border-stone-900 px-8 py-3 uppercase tracking-widest text-xs font-medium hover:bg-stone-900 hover:text-white transition-all">
    Explore the Catalog
  </a>
</section>

<section class="max-w-7xl mx-auto px-6 py-16">
  <h2 class="text-3xl font-display italic mb-10">The Objects</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
    {#each products as product}
      <ProductCard {product} />
    {/each}
  </div>
</section>