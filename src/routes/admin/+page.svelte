<!--
  src/routes/admin/+page.svelte
  Lūmen Admin Dashboard — Light Cream Canvas Theme per DESIGN_GUIDELINES.md
-->
<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  let activeTab = $state<'overview' | 'products' | 'users' | 'orders'>('overview');
  let showAddProductModal = $state(false);
  let submitting = $state(false);
  let searchQuery = $state('');

  // Currency Formatter per DESIGN_GUIDELINES.md §6.2
  function formatKES(amount: number): string {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0
    }).format(amount).replace('KES', 'KSh');
  }

  // Filtered Products
  let filteredProducts = $derived(
    data.products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  // Filtered Users
  let filteredUsers = $derived(
    data.users.filter(u =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  // Mocked Fulfillments/Orders
  const sampleOrders = [
    { id: 'LMN-8921', client: 'Amina Kimani', email: 'amina@example.com', item: 'Oak Pendant Lamp', price: 11570, status: 'Processing', date: '2026-09-09' },
    { id: 'LMN-8920', client: 'David Omondi', email: 'david@example.com', item: 'Minimal Floor Lamp', price: 16770, status: 'Fulfilled', date: '2026-09-09' },
    { id: 'LMN-8919', client: 'Sarah Jenkins', email: 'sarah@example.com', item: 'Glass Globe Chandelier', price: 31200, status: 'In Transit', date: '2026-09-08' },
    { id: 'LMN-8918', client: 'Ken Njoroge', email: 'ken@example.com', item: 'Brass Wall Sconce', price: 9750, status: 'Fulfilled', date: '2026-09-08' },
    { id: 'LMN-8917', client: 'Lucy Wanjiku', email: 'lucy@example.com', item: 'Warm Table Lamp', price: 7670, status: 'Fulfilled', date: '2026-09-07' }
  ];
</script>

<svelte:head>
  <title>Admin Atelier Console — Lūmen</title>
</svelte:head>

<section class="dashboard">
  <!-- Top Banner Header -->
  <div class="dash-hero">
    <div>
      <p class="eyebrow">Executive Console</p>
      <h1 class="page-title">Atelier Management</h1>
    </div>

    <div class="action-bar">
      <button type="button" class="btn-primary" onclick={() => (showAddProductModal = true)}>
        + Add New Product
      </button>
    </div>
  </div>

  <!-- Messages / Alerts -->
  {#if form?.error}
    <div class="alert error" role="alert">{form.error}</div>
  {:else if form?.message}
    <div class="alert success" role="status">{form.message}</div>
  {/if}

  <!-- KPI Metrics Grid -->
  <div class="kpi-grid">
    <div class="kpi-card">
      <span class="kpi-label">Monthly Gross Revenue</span>
      <span class="kpi-value">{formatKES(data.metrics.monthlySalesEstimate)}</span>
      <span class="kpi-sub positive">↑ +14.8% vs last month</span>
    </div>

    <div class="kpi-card">
      <span class="kpi-label">Catalog Inventory Value</span>
      <span class="kpi-value">{formatKES(data.metrics.inventoryValue)}</span>
      <span class="kpi-sub">{data.metrics.totalProducts} lighting objects total</span>
    </div>

    <div class="kpi-card">
      <span class="kpi-label">Registered Clients</span>
      <span class="kpi-value">{data.metrics.totalUsers}</span>
      <span class="kpi-sub">{data.metrics.verifiedUsers} verified email accounts</span>
    </div>

    <div class="kpi-card">
      <span class="kpi-label">Active Orders</span>
      <span class="kpi-value">48</span>
      <span class="kpi-sub positive">98.4% fulfillment rate</span>
    </div>
  </div>

  <!-- Section Navigation Tabs -->
  <div class="tabs-header">
    <div class="tab-buttons">
      <button
        type="button"
        class="tab-btn"
        class:active={activeTab === 'overview'}
        onclick={() => (activeTab = 'overview')}
      >
        Overview
      </button>

      <button
        type="button"
        class="tab-btn"
        class:active={activeTab === 'products'}
        onclick={() => (activeTab = 'products')}
      >
        Catalog ({data.products.length})
      </button>

      <button
        type="button"
        class="tab-btn"
        class:active={activeTab === 'users'}
        onclick={() => (activeTab = 'users')}
      >
        Clients ({data.users.length})
      </button>

      <button
        type="button"
        class="tab-btn"
        class:active={activeTab === 'orders'}
        onclick={() => (activeTab = 'orders')}
      >
        Fulfillments
      </button>
    </div>

    <div class="search-box">
      <input
        type="text"
        placeholder="Filter by name, category or email..."
        bind:value={searchQuery}
      />
    </div>
  </div>

  <!-- TAB 1: OVERVIEW -->
  {#if activeTab === 'overview'}
    <div class="overview-grid">
      <!-- Recent Orders Section -->
      <div class="card-panel">
        <div class="panel-header">
          <h2>Recent Fulfillments</h2>
          <button type="button" class="link-btn" onclick={() => (activeTab = 'orders')}>View all ↗</button>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Client</th>
              <th>Object</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {#each sampleOrders as order}
              <tr>
                <td class="mono">{order.id}</td>
                <td>{order.client}</td>
                <td>{order.item}</td>
                <td class="mono">{formatKES(order.price)}</td>
                <td>
                  <span class="status-pill {order.status.toLowerCase().replace(' ', '-')}">
                    {order.status}
                  </span>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <!-- Quick Catalog View -->
      <div class="card-panel">
        <div class="panel-header">
          <h2>Featured Inventory</h2>
          <button type="button" class="link-btn" onclick={() => (activeTab = 'products')}>Manage ({data.products.length}) ↗</button>
        </div>

        <div class="mini-product-list">
          {#each data.products.slice(0, 5) as p}
            <div class="mini-product-item">
              <img src={p.image} alt={p.name} class="mini-img" />
              <div class="mini-info">
                <span class="mini-title">{p.name}</span>
                <span class="mini-cat">{p.category}</span>
              </div>
              <span class="mini-price">{formatKES(p.price)}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>

  <!-- TAB 2: PRODUCTS CATALOG -->
  {:else if activeTab === 'products'}
    <div class="card-panel">
      <div class="panel-header">
        <h2>Product Catalog ({filteredProducts.length})</h2>
        <button type="button" class="btn-primary" onclick={() => (showAddProductModal = true)}>
          + Add Product
        </button>
      </div>

      <div class="products-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {#each filteredProducts as product}
              <tr>
                <td>
                  <img src={product.image} alt={product.name} class="table-thumb" />
                </td>
                <td class="font-medium">{product.name}</td>
                <td><span class="cat-tag">{product.category}</span></td>
                <td class="mono font-semibold">{formatKES(product.price)}</td>
                <td class="desc-cell">{product.description ?? '—'}</td>
                <td>
                  <form
                    method="POST"
                    action="?/deleteProduct"
                    use:enhance={() => {
                      return async ({ update }) => {
                        await update();
                      };
                    }}
                  >
                    <input type="hidden" name="id" value={product.id} />
                    <button type="submit" class="btn-delete" onclick={(e) => !confirm(`Delete "${product.name}"?`) && e.preventDefault()}>
                      Delete
                    </button>
                  </form>
                </td>
              </tr>
            {:else}
              <tr>
                <td colspan="6" class="empty-cell">No products match "{searchQuery}".</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

  <!-- TAB 3: USER DIRECTORY -->
  {:else if activeTab === 'users'}
    <div class="card-panel">
      <div class="panel-header">
        <h2>Registered Client Accounts ({filteredUsers.length})</h2>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Client Name</th>
            <th>Email</th>
            <th>Verification</th>
            <th>Role</th>
            <th>Registered</th>
            <th>Role Management</th>
          </tr>
        </thead>
        <tbody>
          {#each filteredUsers as user}
            <tr>
              <td class="font-medium">{user.name}</td>
              <td class="mono">{user.email}</td>
              <td>
                {#if user.emailVerified}
                  <span class="status-pill verified">Verified</span>
                {:else}
                  <span class="status-pill pending">Pending</span>
                {/if}
              </td>
              <td>
                <span class="role-badge {user.role}">
                  {user.role.toUpperCase()}
                </span>
              </td>
              <td class="mono text-muted">
                {new Date(user.createdAt).toLocaleDateString()}
              </td>
              <td>
                {#if user.id !== data.user.id}
                  <form
                    method="POST"
                    action="?/toggleUserRole"
                    use:enhance={() => {
                      return async ({ update }) => {
                        await update();
                      };
                    }}
                  >
                    <input type="hidden" name="userId" value={user.id} />
                    <button type="submit" class="btn-secondary-sm">
                      {user.role === 'admin' ? 'Demote to User' : 'Promote to Admin'}
                    </button>
                  </form>
                {:else}
                  <span class="text-muted mono">(You)</span>
                {/if}
              </td>
            </tr>
          {:else}
            <tr>
              <td colspan="6" class="empty-cell">No clients match "{searchQuery}".</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

  <!-- TAB 4: FULFILLMENTS / ORDERS -->
  {:else if activeTab === 'orders'}
    <div class="card-panel">
      <div class="panel-header">
        <h2>Atelier Orders & Fulfillments</h2>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Order Ref</th>
            <th>Date</th>
            <th>Customer</th>
            <th>Item</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {#each sampleOrders as order}
            <tr>
              <td class="mono font-semibold">{order.id}</td>
              <td class="mono text-muted">{order.date}</td>
              <td>
                <div>{order.client}</div>
                <div class="mono text-muted" style="font-size: 0.7rem;">{order.email}</div>
              </td>
              <td>{order.item}</td>
              <td class="mono font-semibold">{formatKES(order.price)}</td>
              <td>
                <span class="status-pill {order.status.toLowerCase().replace(' ', '-')}">
                  {order.status}
                </span>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}

  <!-- ADD PRODUCT MODAL -->
  {#if showAddProductModal}
    <div
      class="modal-backdrop"
      role="presentation"
      onclick={() => (showAddProductModal = false)}
      onkeydown={(e) => e.key === 'Escape' && (showAddProductModal = false)}
    >
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabindex="-1"
        onclick={(e) => e.stopPropagation()}
        onkeydown={(e) => e.stopPropagation()}
      >
        <div class="modal-header">
          <h2 id="modal-title">Add New Lighting Object</h2>
          <button type="button" class="close-btn" onclick={() => (showAddProductModal = false)}>✕</button>
        </div>

        <form
          method="POST"
          action="?/createProduct"
          use:enhance={() => {
            submitting = true;
            return async ({ update }) => {
              await update();
              submitting = false;
              showAddProductModal = false;
            };
          }}
        >
          <div class="form-grid">
            <label>
              <span>Product Title *</span>
              <input name="name" type="text" placeholder="e.g. Sculptural Alabaster Sconce" required />
            </label>

            <label>
              <span>Category *</span>
              <select name="category" required>
                <option value="Pendant">Pendant</option>
                <option value="Floor Lamp">Floor Lamp</option>
                <option value="Table Lamp">Table Lamp</option>
                <option value="Sconce">Sconce</option>
                <option value="Chandelier">Chandelier</option>
              </select>
            </label>

            <label>
              <span>Price in KES (KSh) *</span>
              <input name="price" type="number" min="100" placeholder="12500" required />
            </label>

            <label>
              <span>Image Asset URL *</span>
              <input name="image" type="url" placeholder="https://images.unsplash.com/..." required />
            </label>

            <label class="col-span-2">
              <span>Description</span>
              <textarea name="description" rows="3" placeholder="Describe materials, lighting warmth, and craftsmanship..."></textarea>
            </label>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-secondary" onclick={() => (showAddProductModal = false)}>Cancel</button>
            <button type="submit" class="btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Add to Catalog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  {/if}
</section>

<style>
  .dashboard {
    display: flex;
    flex-direction: column;
    gap: 32px;
    color: var(--foreground, #221812);
  }

  .dash-hero {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-bottom: 16px;
    border-bottom: 1px solid rgba(34, 24, 18, 0.15);
  }

  .eyebrow {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.6875rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--accent, #f6922e);
    margin: 0 0 4px;
  }

  .page-title {
    font-family: var(--font-display, 'Playfair Display', serif);
    font-style: italic;
    font-size: 2.25rem;
    font-weight: 600;
    margin: 0;
    color: var(--foreground, #221812);
  }

  .alert {
    padding: 12px 16px;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    border-radius: 2px;
  }

  .alert.error {
    background: rgba(246, 70, 70, 0.1);
    color: #c53030;
    border: 1px solid rgba(246, 70, 70, 0.25);
  }

  .alert.success {
    background: rgba(46, 246, 146, 0.15);
    color: #276749;
    border: 1px solid rgba(46, 246, 146, 0.3);
  }

  /* KPI Grid */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 20px;
  }

  .kpi-card {
    background: #ffffff;
    border: 1px solid rgba(34, 24, 18, 0.12);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: border-color 200ms ease, box-shadow 200ms ease;
  }

  .kpi-card:hover {
    border-color: var(--accent, #f6922e);
    box-shadow: 0 4px 20px rgba(34, 24, 18, 0.05);
  }

  .kpi-label {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.6875rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground, #625245);
  }

  .kpi-value {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--foreground, #221812);
  }

  .kpi-sub {
    font-size: 0.75rem;
    color: var(--muted-foreground, #625245);
  }

  .kpi-sub.positive {
    color: #276749;
    font-weight: 500;
  }

  /* Tabs Header */
  .tabs-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    border-bottom: 1px solid rgba(34, 24, 18, 0.15);
    padding-bottom: 12px;
    flex-wrap: wrap;
  }

  .tab-buttons {
    display: flex;
    gap: 8px;
  }

  .tab-btn {
    background: transparent;
    border: none;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted-foreground, #625245);
    padding: 8px 16px;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 150ms ease;
  }

  .tab-btn:hover {
    color: var(--foreground, #221812);
  }

  .tab-btn.active {
    color: var(--foreground, #221812);
    border-bottom-color: var(--accent, #f6922e);
    font-weight: 600;
  }

  .search-box input {
    background: #ffffff;
    border: 1px solid rgba(34, 24, 18, 0.2);
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    padding: 8px 14px;
    width: 280px;
  }

  .search-box input:focus {
    outline: none;
    border-color: var(--accent, #f6922e);
  }

  /* Card Panels */
  .card-panel {
    background: #ffffff;
    border: 1px solid rgba(34, 24, 18, 0.12);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .panel-header h2 {
    font-family: var(--font-display, 'Playfair Display', serif);
    font-style: italic;
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
  }

  /* Overview Grid */
  .overview-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
  }

  @media (max-width: 1024px) {
    .overview-grid {
      grid-template-columns: 1fr;
    }
  }

  /* Data Table */
  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.8125rem;
    text-align: left;
  }

  .data-table th {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground, #625245);
    padding: 12px 16px;
    border-bottom: 1px solid rgba(34, 24, 18, 0.15);
  }

  .data-table td {
    padding: 14px 16px;
    border-bottom: 1px solid rgba(34, 24, 18, 0.08);
    vertical-align: middle;
  }

  .data-table tr:hover td {
    background: rgba(34, 24, 18, 0.02);
  }

  .font-medium { font-weight: 500; }
  .font-semibold { font-weight: 600; }
  .mono { font-family: var(--font-mono, 'JetBrains Mono', monospace); }
  .text-muted { color: var(--muted-foreground, #625245); }

  .table-thumb {
    width: 44px;
    height: 44px;
    object-fit: cover;
    border-radius: 4px;
    border: 1px solid rgba(34, 24, 18, 0.1);
  }

  .cat-tag {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    background: var(--secondary, #ece3d6);
    color: var(--foreground, #221812);
    padding: 3px 8px;
    border-radius: 2px;
  }

  .desc-cell {
    max-width: 280px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--muted-foreground, #625245);
  }

  /* Status Pills */
  .status-pill {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 12px;
  }

  .status-pill.fulfilled, .status-pill.verified {
    background: rgba(46, 246, 146, 0.15);
    color: #276749;
  }

  .status-pill.processing, .status-pill.pending {
    background: rgba(246, 146, 46, 0.15);
    color: #c05c00;
  }

  .status-pill.in-transit {
    background: rgba(60, 160, 240, 0.15);
    color: #1a73e8;
  }

  /* Role Badge */
  .role-badge {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 2px;
  }

  .role-badge.ADMIN {
    background: var(--primary, #221812);
    color: var(--background, #f9f3e6);
  }

  .role-badge.USER {
    background: var(--secondary, #ece3d6);
    color: var(--foreground, #221812);
  }

  /* Buttons */
  .btn-primary {
    background: var(--primary, #221812);
    color: var(--background, #f9f3e6);
    border: none;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    padding: 10px 20px;
    cursor: pointer;
    transition: opacity 150ms ease;
  }

  .btn-primary:hover {
    opacity: 0.9;
  }

  .btn-secondary {
    background: transparent;
    border: 1px solid rgba(34, 24, 18, 0.3);
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    padding: 10px 20px;
    cursor: pointer;
  }

  .btn-secondary-sm {
    background: transparent;
    border: 1px solid rgba(34, 24, 18, 0.3);
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    padding: 4px 10px;
    cursor: pointer;
  }

  .btn-delete {
    background: transparent;
    border: 1px solid rgba(246, 70, 70, 0.4);
    color: #c53030;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    padding: 4px 10px;
    cursor: pointer;
  }

  .btn-delete:hover {
    background: #c53030;
    color: #ffffff;
  }

  .link-btn {
    background: none;
    border: none;
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    color: var(--accent, #f6922e);
    cursor: pointer;
  }

  /* Mini List */
  .mini-product-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .mini-product-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px;
    border-bottom: 1px solid rgba(34, 24, 18, 0.08);
  }

  .mini-img {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 4px;
  }

  .mini-info {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .mini-title {
    font-size: 0.8125rem;
    font-weight: 500;
  }

  .mini-cat {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    color: var(--muted-foreground, #625245);
  }

  .mini-price {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--foreground, #221812);
  }

  .empty-cell {
    text-align: center;
    color: var(--muted-foreground, #625245);
    padding: 32px !important;
  }

  /* Modal */
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(34, 24, 18, 0.6);
    backdrop-filter: blur(8px);
    z-index: 150;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    box-sizing: border-box;
  }

  .modal-card {
    background: #ffffff;
    border: 1px solid rgba(34, 24, 18, 0.2);
    width: 100%;
    max-width: 580px;
    padding: 32px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 24px;
    z-index: 200;
    color: var(--foreground, #221812);
    box-shadow: 0 20px 40px rgba(34, 24, 18, 0.15);
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .modal-header h2 {
    font-family: var(--font-display, 'Playfair Display', serif);
    font-style: italic;
    font-size: 1.5rem;
    margin: 0;
  }

  .close-btn {
    background: none;
    border: none;
    color: var(--muted-foreground, #625245);
    font-size: 1.25rem;
    cursor: pointer;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .col-span-2 { grid-column: span 2; }

  .form-grid label {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .form-grid label span {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    color: var(--muted-foreground, #625245);
  }

  .form-grid input, .form-grid select, .form-grid textarea {
    background: var(--background, #f9f3e6);
    border: 1px solid rgba(34, 24, 18, 0.2);
    color: var(--foreground, #221812);
    font-family: var(--font-sans, 'Inter', sans-serif);
    font-size: 0.8125rem;
    padding: 10px 12px;
    box-sizing: border-box;
  }

  .form-grid input:focus, .form-grid select:focus, .form-grid textarea:focus {
    outline: none;
    border-color: var(--accent, #f6922e);
  }

  .modal-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 8px;
  }
</style>
