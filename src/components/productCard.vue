<script setup>
import { useCart } from '../stores/cart.js'
import { useRouter } from 'vue-router';
defineProps(['item']);

const store = useCart();

const router = useRouter();

</script>

<template>
  <div>
    <li @click="router.push(`/oneProduct/${item.id}`)" >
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