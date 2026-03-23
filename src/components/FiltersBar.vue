<script setup>
import { computed } from 'vue'

const props = defineProps({
  categories: {
    type: Array,
    required: true
  },
  selectedCategory: {
    type: String,
    required: true
  },
  searchQuery: {
    type: String,
    required: true
  },
  sortOption: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update-category', 'update-search', 'update-sort'])

const selectedCategoryModel = computed({
  get: () => props.selectedCategory,
  set: value => emit('update-category', value)
})

const searchQueryModel = computed({
  get: () => props.searchQuery,
  set: value => emit('update-search', value)
})

const sortOptionModel = computed({
  get: () => props.sortOption,
  set: value => emit('update-sort', value)
})
</script>

<template>
  <section class="filters-bar">
    <div class="filter-group">
      <label for="category">Category</label>
      <select id="category" v-model="selectedCategoryModel">
        <option
          v-for="category in categories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>
    </div>

    <div class="filter-group">
      <label for="search">Search</label>
      <input
        id="search"
        v-model="searchQueryModel"
        type="text"
        placeholder="Search by product name"
      />
    </div>

    <div class="filter-group">
      <label for="sort">Sort by</label>
      <select id="sort" v-model="sortOptionModel">
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>
    </div>
  </section>
</template>