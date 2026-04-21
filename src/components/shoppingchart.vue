<script setup>
import { useCart } from '@/stores/cart';
import {ref, computed, watch} from 'vue'

const store = useCart()
const showBasket = ref(false)
watch(() => store.count, (newCount) => {
    if (newCount === 0) showBasket.value = false
})  
const showLogo = computed(() => store.count > 0)


</script>

<template>
    <i id="logo" class="pi pi-shopping-cart" @click="showBasket = !showBasket" v-if="showLogo"></i>
    <div class="container" v-if="showBasket">
<div v-for="item in store.cartItems" :key="item.id" class="item-row">
    <p>{{ item.name }}</p>
    <p>{{ item.price }}</p>
    <p class="quantity">x{{ item.quantity }}</p>
    <i class="pi pi-times" @click="store.removeItem(item.id)"></i>
</div>
    <br>
    <strong>Total items: {{ store.count }}</strong>
    </div>
</template>

<style scoped>
#logo{
    position: fixed;
    top: 60px;
    right: 125px;
    font-size: 45px;
}

.container {
    position: fixed;
    top: 110px;      
    right: 80px;      
    background-color: grey;
    width: 400px;
    height: 500px;
}
.item-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 10px;
}
</style>