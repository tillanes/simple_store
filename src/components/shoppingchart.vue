<script setup>
import { useCart } from '@/stores/cart';
import {ref, computed, watch} from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();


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
    <p id="name">{{ item.name }}</p>
    <p id="itemPrice">{{ item.price }}</p>
    <p class="quantity">x{{ item.quantity }}</p>
    <i class="pi pi-times" @click="store.removeItem(item.id)"></i>
</div>
    <br>
    <strong id="totalItems">Total items: {{ store.count }}</strong>
    <strong id="totalPrice">Total price: {{ store.price }}€</strong>
    <button id="checkout" @click="router.push('/checkout')">Check out</button>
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
    z-index: 10;

}
.item-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 10px;
}
.quantity {
    margin-right: 15px;
}
#name{
    flex:1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-right: 8px;
}
#itemPrice{
    text-align: center;
    flex-shrink: 0;
    margin-right: 90px;
    width: 60px;
}
#totalItems{
    display: block;
    padding-bottom: 15px;
}
#checkout{
    float: right;
    margin-right: 20px;
}
</style>