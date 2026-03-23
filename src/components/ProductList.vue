<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['add-to-cart'])

function handleAddToCart(product) {
  emit('add-to-cart', product)
}
</script>

<template>
  <section>
    <div v-if="products.length > 0" class="products-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="handleAddToCart"
      />
    </div>

    <p v-else class="empty-state">No products found.</p>
  </section>
</template>