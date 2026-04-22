<script setup >
import { useRoute, useRouter } from 'vue-router';
import { clothes } from '../data.js';
import ProductCard from '../components/productCard.vue';
import cartC from '../components/shoppingchart.vue'

const route = useRoute();
const router = useRouter();



const categoryID = route.params.id;

console.log('categoryID:', categoryID)
console.log('items:', clothes[categoryID])

const productobj = clothes[categoryID][0];
const productType = productobj.type;



const items = clothes[categoryID];

</script>


<template>
    <i @click="router.back()"class="pi pi-arrow-left" id="arrow" ></i>
    <h1 id="title">{{ productType }}</h1>
    <cartC id="cart"></cartC>
    <ul id="clothes">
            <ProductCard v-for="item in items" :key="item.id" :item="item" :categoryID="categoryID"></ProductCard>
    </ul>
    
</template>

<style scoped>
    #clothes{
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-items: center;
        padding-top: 50px; 
    }
    #clothes li {
        padding: 15px;
    }

    #cart{
        float: right;
        margin-right: 80px;
    }
    #arrow{
    position: relative;
    font-size: 30px;
    left: 20px;
    top: 15px;
    }
    #title{
        text-align: center;
    }
</style>