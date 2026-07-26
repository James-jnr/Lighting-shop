<script>
  let { product } = $props();




  // this is used to format the price to only display KSE as the currency 
  function formatPrice(amount) {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(amount);
  }
</script>


<!--
<a href="/products/{product.id}" class="card">
  <img src={product.image} alt={product.name} />
  <h3>{product.name}</h3>
  <p>{formatPrice(product.price)}</p>
</a>
--->

<a href="/products/{product.id}" class="group block">
  <div class="relative overflow-hidden mb-4 aspect-4/5 bg-stone-100">
    <img
      src={product.image}
      alt={product.name}
      class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
      <div class="size-9 bg-accent rounded-full flex items-center justify-center shadow-lg">
        <span class="text-white text-xl leading-none">+</span>
      </div>
    </div>
  </div>

  
  <div class="flex justify-between items-start gap-4">
    <div class="min-w-0">
      <span class="font-mono text-[10px] uppercase text-stone-400 block mb-1">
        {product.category}
      </span>
      <h3 class="text-lg font-medium tracking-tight truncate">{product.name}</h3>
    </div>
    <span class="font-mono text-sm shrink-0">{formatPrice(product.price)}</span>
  </div>
</a>


<style>
  
</style>
