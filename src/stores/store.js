import { defineStore } from 'pinia'

export const useCart = defineStore('cart', {
  state: () => ({ cart: 0 }),
  getters: {
    count: (state) => state.cart  
  },
  actions: {
    increment() { this.cart++ }
  }
})