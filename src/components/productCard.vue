<script setup>
import { useCart } from '../stores/cart.js'
import { useRouter } from 'vue-router';
const props = defineProps(['item','categoryID']);


const store = useCart();

const router = useRouter();

</script>

<template>
  <div @click="router.push(`/oneProduct/${categoryID}/${item.id}`)">
      <img id="image":src="item.img" />
      <p>{{ item.name }}</p>
      <p>{{ item.price }}</p>
      <button id="knapp" @click.stop="store.addItem(item)">press</button>
  </div>
  
</template>

<style scoped>
#knapp {
    width: 60px;
    height: 20px;
    font-size: 15px;
    
}
#image {
    width: 200px;
    height: auto;
}
</style>