<script setup >
import { useRoute } from 'vue-router';
import { clothes } from '../data.js';

const route = useRoute();

const categoryID = route.params.id;

const items = clothes[categoryID]

</script>


<template>
    <h1>Product view</h1>
    <ul id="clothes">
        <li v-for="item in items">
            <img :src="item.img" />
            <p>{{ item.name }}</p>
            <p>{{ item.price }}</p>
            
        </li>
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

</style>