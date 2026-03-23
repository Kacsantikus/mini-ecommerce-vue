<script setup>
import { formatCurrency } from '../utils/formatters'

defineProps({
  cartItems: {
    type: Array,
    required: true
  },
  itemCount: {
    type: Number,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['remove-item', 'clear-cart'])

function handleRemoveItem(productId) {
  emit('remove-item', productId)
}

function handleClearCart() {
  emit('clear-cart')
}
</script>

<template>
  <section class="cart-summary">
    <div class="cart-summary-header">
      <h2>Cart Summary</h2>
      <button
        v-if="cartItems.length > 0"
        class="clear-cart-button"
        @click="handleClearCart"
      >
        Clear cart
      </button>
    </div>

    <div class="cart-overview">
      <p><strong>Total items:</strong> {{ itemCount }}</p>
      <p><strong>Total price:</strong> {{ formatCurrency(totalPrice) }}</p>
    </div>

    <div v-if="cartItems.length > 0">
      <h3>Items</h3>

      <ul class="cart-list">
        <li
          v-for="item in cartItems"
          :key="item.product.id"
          class="cart-list-item"
        >
          <div class="cart-item-details">
            <span class="cart-item-name">{{ item.product.name }}</span>
            <span class="cart-item-meta">
              {{ item.quantity }} × {{ formatCurrency(item.product.price) }}
            </span>
          </div>

          <button
            class="remove-item-button"
            @click="handleRemoveItem(item.product.id)"
          >
            Remove
          </button>
        </li>
      </ul>
    </div>

    <p v-else class="empty-cart">Your cart is empty.</p>
  </section>
</template>