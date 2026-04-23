<script setup>
import { useCart } from '@/stores/cart';
import { useRouter } from 'vue-router';

const router = useRouter();
const store = useCart();

</script>

<template>
    <i @click="router.back()" class="pi pi-arrow-left" id="arrow"></i>
    <h1 id="title">Checkout</h1>

    <div id="items" v-for="item in store.cartItems" :key="item.id">
        <img id="image" :src="item.img" />
        <div id="text">
            <strong>{{ item.name }}</strong>
            <div v-for="mat in item.material" :key="mat">
                <p>{{ mat }}</p>
            </div>
        </div>
        <i class="pi pi-plus"></i>
        <p id="quantity">Quantity: {{ item.quantity }}</p>
    </div>
</template>

<style scoped>
    #title {
        text-align: center;
    }

    #items {
        display: flex;
        align-items: center;
        background-color: rgb(214, 232, 248);
        margin: 12px 299px;
        padding: 12px;
        border-radius: 8px;
    }

    #image {
        height: 154px;
        flex-shrink: 0;
        margin-left: 20px;
    }

    #text {
        flex: 1;
        text-align: center;
    }

    #text p {
        margin: 4px 0;
    }

    #quantity {
        flex-shrink: 0;
        margin: 0;
        font-weight: bold;
        min-width: 100px;
        text-align: right;
    }

    #arrow {
        position: relative;
        font-size: 30px;
        left: 20px;
        top: 15px;
    }
</style>