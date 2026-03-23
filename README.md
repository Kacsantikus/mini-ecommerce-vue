# Mini E-Commerce Frontend in Vue.js

A small frontend-only e-commerce demo built with Vue 3, Vite, and the Composition API.

## Overview

This project was created as a technical assignment to demonstrate core Vue.js concepts in a simple e-commerce scenario using mock data only.

The application allows users to:

- browse a product list
- filter products by category
- search products by name
- sort products by price or rating
- add products to a cart
- remove items from the cart
- clear the cart
- view cart totals and quantities

No backend, authentication, or persistence is used.

## Features

- Product list with 10 mock products
- Category filter
- Case-insensitive text search by product name
- Sorting options:
  - Price: Low to High
  - Price: High to Low
  - Rating: High to Low
- Out-of-stock state with disabled button
- Add to cart functionality
- Quantity increment when the same item is added multiple times
- Cart summary with:
  - total item count
  - total price
  - item list with quantities
- Remove item from cart
- Clear cart action
- Empty state when no products match the filters
- Embedded SVG placeholders for reliable product images

## Tech Stack

- Vue 3
- Vite
- JavaScript
- Composition API
- CSS

## Vue Concepts Demonstrated

This project intentionally uses the following Vue features required by the assignment:

- ref
- computed
- script setup
- props
- custom events with emit
- v-model
- v-for
- v-if / v-else

## Project Structure

```text
src/
  components/
    CartSummary.vue
    FiltersBar.vue
    ProductCard.vue
    ProductList.vue
  data/
    products.js
  utils/
    formatters.js
  App.vue
  main.js
  style.css
public/
  favicon.svg
  icons.svg
README.md
```

## Data Model

Each product contains the following fields:

- id (number)
- name (string)
- price (number)
- category (string)
- inStock (boolean)
- rating (number from 1 to 5)
- image (string)

Example:

```js
{
  id: 1,
  name: "Running Shoes Pro",
  price: 89.99,
  category: "Shoes",
  inStock: true,
  rating: 4,
  image: "data:image/svg+xml,..."
}
```

Cart items are stored in this format:

```js
{
  product: { ... },
  quantity: 2
}
```

This makes it easy to display product information and calculate totals.

## Filtering and Sorting Logic

The displayed product list is derived using a computed property.

The logic combines:

1. category filter
2. search by product name
3. sorting by selected option

The original products array is not mutated during filtering or sorting.

Supported sorting options:

- default
- price-asc
- price-desc
- rating-desc

## Cart Logic

When the user clicks **Add to Cart**:

- if the product is not already in the cart, it is added with quantity `1`
- if the product already exists in the cart, its quantity is increased

Users can also:

- remove individual items from the cart
- clear the entire cart

The cart summary updates automatically through computed properties.

## Prerequisites

Make sure you have installed:

- Node.js LTS
- npm

Check versions:

```bash
node -v
npm -v
```

## Installation and Run

Clone the repository:

```bash
git clone https://github.com/Kacsantikus/mini-ecommerce-vue.git
cd mini-ecommerce-vue
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173/
```

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Notes

- The app uses mock data only
- Product images use embedded SVG placeholders for reliability, so the UI does not depend on external image services
- No backend or API is used
- No persistence is included, so refreshing the page resets the cart
- State is intentionally kept in `App.vue` to keep the solution simple and easy to understand
