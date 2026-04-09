<script setup>
defineProps(['item']);
</script>

<template>
    <li>
       <img :src="item.img" /> 
       <p>{{ item.name }}</p>
       <p>{{ item.price }}</p>
    </li>
</template>

<style scoped>
</style>