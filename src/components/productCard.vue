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
      <p id="name">{{ item.name }}</p>
      <p>{{ item.price }}</p>
      <i class="pi pi-cart-plus" id="knapp" @click.stop="store.addItem(item)"></i>
  </div>
  
</template>

<style scoped>
#knapp {
    position: relative;
    width: 60px;
    height: 20px;
    font-size: 20px;
    top: -65px;
    left: 170px;
    cursor: pointer;
}
#image {
    width: 200px;
    height: auto;
    cursor: pointer;
}
#name{
    cursor: pointer;
}

</style>