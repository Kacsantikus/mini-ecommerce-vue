<script setup>
import { formatCurrency } from '../utils/formatters'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add-to-cart'])

function handleAddToCart() {
  emit('add-to-cart', props.product)
}
</script>

<template>
  <article class="product-card">
    <img
      :src="product.image"
      :alt="product.name"
      class="product-image"
      loading="lazy"
    />

    <div class="product-content">
      <h3>{{ product.name }}</h3>
      <p class="product-price">{{ formatCurrency(product.price) }}</p>
      <p class="product-meta">Category: {{ product.category }}</p>
      <p class="product-meta">Rating: {{ product.rating }}/5</p>

      <p v-if="!product.inStock" class="stock-badge out-of-stock">
        Out of stock
      </p>
      <p v-else class="stock-badge in-stock">
        In stock
      </p>

      <button
        class="add-button"
        :disabled="!product.inStock"
        @click="handleAddToCart"
      >
        Add to Cart
      </button>
    </div>
  </article>
</template>