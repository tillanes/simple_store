<script setup>
import { useRoute } from 'vue-router'
import { clothes } from '../data.js'
defineProps(['item'])
const route = useRoute();
const allItems = Object.values(clothes).flat();
const item = allItems.find(i => i.id == route.params.id);

</script>

<template>
    <h1>{{ item.name }}</h1>
    <img :src="item.img" />
    <p>{{ item.price }}</p>
</template>

<style scoped></style>