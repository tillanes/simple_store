<script setup>
import { useRoute } from 'vue-router'
import { clothes } from '../data.js'
defineProps(['item'])
const route = useRoute();
const allItems = Object.values(clothes).flat();
const item = allItems.find(i => i.id == route.params.id);

</script>

<template>
    <h1 id="name">{{ item.name }}</h1>
    <img id="image":src="item.img" />
    <div id="info">
        <strong>{{ item.price }}</strong>
        <strong><p>{{ item.description }}</p></strong>
        <p v-for="(mat, index) in item.material" :key="index">
            {{ mat }}
        </p>
    </div>
    
</template>

<style scoped>
#name{
    text-align: center;
}
#image{
    width: 165px;
    height: auto;
    margin-left:275px;
}
#info{
    float: right;
    padding-right: 275px;
    padding-top: 75px;
}
</style>