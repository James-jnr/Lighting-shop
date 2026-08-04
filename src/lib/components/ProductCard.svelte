<script lang="ts">
  /**
   * ============================================================================
   * PRODUCT CARD COMPONENT (Svelte 5)
   * Displays product photo with hover zoom effect, category, title, and KES price.
   * Styled via custom CSS component classes defined in `src/app.css`.
   * ============================================================================
   */
  /** TypeScript Props interface for the Product Object */
  interface Props {
    product: {
      id: number | string;
      name: string;
      category?: string;
      price: number;
      image: string;
      description?: string | null;
    };
  }
  // Declare component props using Svelte 5 $props() rune
  let { product }: Props = $props();
  /**
   * Formats numeric price into Kenyan Shillings (KES) currency format.
   * Example: 59 -> "KES 59" or "KSh 59"
   */
  function formatPrice(amount: number): string {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0
    }).format(amount);
  }
  
  //Function for adding a product to cart directly 
 import { goto } from '$app/navigation';
    function addToCart(event: MouseEvent) {
    event.preventDefault();      // stop the <a> from navigating
    event.stopPropagation();     // stop the click from bubbling up
    goto('/cart');
  }
  
  
</script>
<!-- Semantic Article Container -->
<article class="product-card group">
  <!-- Clickable Product Card Link with Focus Ring Accessibility -->
  <a href="/products/{product.id}" class="product-card-link">
    
    <!-- Photography Wrapper Frame with Aspect Ratio 4:5 -->
    <div class="product-card-image-wrapper">
      <!-- Lazy Loaded Product Image -->
      <img
        src={product.image} alt={product.name}
        loading="lazy"
        class="product-card-image"/>
      
      <!-- Floating Action (+) Hover Badge 
      <div class="product-card-badge">
        <div class="product-card-badge-circle" aria-hidden="true">
          <span class="text-xl leading-none font-medium">+</span>
        </div>
      </div> -->
      <!-- Floating Action (+) Hover Badge -->
      <button
        class="product-card-badge"
        onclick={addToCart}
        aria-label="Add to cart">
          <div class="product-card-badge-circle" aria-hidden="true">
          <span class="text-xl leading-none font-medium">+</span>
          </div>
      </button>
      
      
    </div>
    <!-- Product Meta Details & Pricing -->
    <div class="product-card-details">
      <div class="min-w-0">
        {#if product.category}
          <!-- JetBrains Mono Category Label -->
          <span class="product-card-category">
            {product.category}
          </span>
        {/if}
        
        <!-- Product Title Heading -->
        <h3 class="product-card-title">
          {product.name}
        </h3>
      </div>
      
      <!-- KES Formatted Price Label -->
      <span class="product-card-price">
        {formatPrice(product.price)}
      </span>
    </div>
  </a>
</article>