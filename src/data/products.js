function createPlaceholderImage(label, background = '#2563eb', text = '#ffffff') {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" rx="24" fill="${background}" />
      <text
        x="50%"
        y="50%"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial, Helvetica, sans-serif"
        font-size="32"
        fill="${text}"
      >
        ${label}
      </text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export const products = [
  {
    id: 1,
    name: 'Running Shoes Pro',
    price: 89.99,
    category: 'Shoes',
    inStock: true,
    rating: 4,
    image: createPlaceholderImage('Running Shoes Pro', '#2563eb')
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 129.99,
    category: 'Electronics',
    inStock: true,
    rating: 5,
    image: createPlaceholderImage('Wireless Headphones', '#7c3aed')
  },
  {
    id: 3,
    name: 'Smart Watch Fit',
    price: 149.99,
    category: 'Electronics',
    inStock: false,
    rating: 4,
    image: createPlaceholderImage('Smart Watch Fit', '#9333ea')
  },
  {
    id: 4,
    name: 'Classic T-Shirt',
    price: 24.99,
    category: 'Clothing',
    inStock: true,
    rating: 3,
    image: createPlaceholderImage('Classic T-Shirt', '#059669')
  },
  {
    id: 5,
    name: 'Leather Backpack',
    price: 79.99,
    category: 'Accessories',
    inStock: true,
    rating: 5,
    image: createPlaceholderImage('Leather Backpack', '#ea580c')
  },
  {
    id: 6,
    name: 'Sports Cap',
    price: 19.99,
    category: 'Accessories',
    inStock: false,
    rating: 3,
    image: createPlaceholderImage('Sports Cap', '#f97316')
  },
  {
    id: 7,
    name: 'Casual Sneakers',
    price: 69.99,
    category: 'Shoes',
    inStock: true,
    rating: 4,
    image: createPlaceholderImage('Casual Sneakers', '#1d4ed8')
  },
  {
    id: 8,
    name: 'Denim Jacket',
    price: 99.99,
    category: 'Clothing',
    inStock: true,
    rating: 5,
    image: createPlaceholderImage('Denim Jacket', '#0f766e')
  },
  {
    id: 9,
    name: 'Bluetooth Speaker',
    price: 59.99,
    category: 'Electronics',
    inStock: true,
    rating: 4,
    image: createPlaceholderImage('Bluetooth Speaker', '#6d28d9')
  },
  {
    id: 10,
    name: 'Travel Duffel Bag',
    price: 54.99,
    category: 'Accessories',
    inStock: true,
    rating: 4,
    image: createPlaceholderImage('Travel Duffel Bag', '#c2410c')
  }
]