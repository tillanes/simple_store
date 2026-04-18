<script setup>
import { useCart } from '../stores/cart.js'
defineProps(['item']);

const store = useCart();

</script>

<template>
  <div>
    <li>
      <img :src="item.img" />
      <p>{{ item.name }}</p>
      <p>{{ item.price }}</p>
    </li>
    <button id="knapp" @click="store.addItem(item)">press</button>
  </div>
</template>

<style scoped>
#knapp {
    width: 60px;
    height: 20px;
    font-size: 15px;
}
</style>