<script setup >
import { useRoute } from 'vue-router';
import { clothes } from '../data.js';
import ProductCard from '../components/productCard.vue';


const route = useRoute();

const categoryID = route.params.id;

const items = clothes[categoryID]

</script>


<template>
    <h1>Product view</h1>
    <ul id="clothes">
            <ProductCard v-for="item in items" :key="item.id" :item="item"></ProductCard>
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
</style>