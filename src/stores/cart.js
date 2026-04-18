import { defineStore } from 'pinia'

export const useCart = defineStore('cart', {
  state: () => ({
    cart: []
  }),

  getters: {
    count: (state) => state.cart  
  },
 actions: {
    addItem(product) {        
      this.cart.push(product)
    }
  }
})