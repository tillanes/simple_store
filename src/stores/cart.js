import { defineStore } from 'pinia'

export const useCart = defineStore('cart', {
  state: () => ({
    cart: []
  }),

  getters: {
    cartItems: (state) => state.cart,
    count: (state) => state.cart.reduce((total, item) => total + item.quantity, 0),
    price: (state) => state.cart.reduce((price, item) => price + parseFloat(item.price) * item.quantity, 0)
  },
actions: {
    addItem(product) {
        const existing = this.cart.find(item => item.id === product.id)
        if (existing) {
            existing.quantity++
        } else {
            this.cart.push({ ...product, quantity: 1 })
        }
    },
    removeItem(id) {
        const existing = this.cart.find(item => item.id === id)
        if (existing.quantity > 1) {
            existing.quantity--
        } else {
            this.cart = this.cart.filter(item => item.id !== id)
        }
    }
}
})