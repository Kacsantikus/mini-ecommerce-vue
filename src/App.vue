<script setup>
import { ref, computed } from 'vue'
import { products } from './data/products'
import FiltersBar from './components/FiltersBar.vue'
import ProductList from './components/ProductList.vue'
import CartSummary from './components/CartSummary.vue'

const cart = ref([])

const selectedCategory = ref('All')
const searchQuery = ref('')
const sortOption = ref('default')

const categories = computed(() => {
  const uniqueCategories = [...new Set(products.map(product => product.category))]
  return ['All', ...uniqueCategories]
})

const filteredAndSortedProducts = computed(() => {
  let result = [...products]

  if (selectedCategory.value !== 'All') {
    result = result.filter(product => product.category === selectedCategory.value)
  }

  if (searchQuery.value.trim()) {
    const normalizedQuery = searchQuery.value.trim().toLowerCase()
    result = result.filter(product =>
      product.name.toLowerCase().includes(normalizedQuery)
    )
  }

  if (sortOption.value === 'price-asc') {
    result.sort((a, b) => a.price - b.price)
  } else if (sortOption.value === 'price-desc') {
    result.sort((a, b) => b.price - a.price)
  } else if (sortOption.value === 'rating-desc') {
    result.sort((a, b) => b.rating - a.rating)
  }

  return result
})

const cartItemCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0)
})

const cartTotalPrice = computed(() => {
  return cart.value.reduce((total, item) => {
    return total + item.product.price * item.quantity
  }, 0)
})

function addToCart(product) {
  const existingItem = cart.value.find(item => item.product.id === product.id)

  if (existingItem) {
    existingItem.quantity += 1
    return
  }

  cart.value.push({
    product,
    quantity: 1
  })
}

function removeFromCart(productId) {
  cart.value = cart.value.filter(item => item.product.id !== productId)
}

function clearCart() {
  cart.value = []
}
</script>

<template>
  <div class="app-container">
    <header class="page-header">
      <div class="title-row">
        <h1>Mini E-Commerce Store</h1>
        <span class="cart-badge">
          Cart: {{ cartItemCount }}
        </span>
      </div>

      <p>Vue 3 demo with filtering, sorting, and cart summary.</p>
    </header>

    <FiltersBar
      :categories="categories"
      :selected-category="selectedCategory"
      :search-query="searchQuery"
      :sort-option="sortOption"
      @update-category="selectedCategory = $event"
      @update-search="searchQuery = $event"
      @update-sort="sortOption = $event"
    />

    <div class="content-layout">
      <main class="products-section">
        <div class="section-header">
          <h2>Products</h2>
          <span class="results-count">{{ filteredAndSortedProducts.length }} result(s)</span>
        </div>

        <ProductList
          :products="filteredAndSortedProducts"
          @add-to-cart="addToCart"
        />
      </main>

      <aside class="cart-section">
        <CartSummary
          :cart-items="cart"
          :item-count="cartItemCount"
          :total-price="cartTotalPrice"
          @remove-item="removeFromCart"
          @clear-cart="clearCart"
        />
      </aside>
    </div>
  </div>
</template>