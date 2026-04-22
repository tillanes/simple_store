<script setup>
import { useRouter} from 'vue-router';

const router = useRouter()
</script>

<template>
      <h1 id="home">Simple store</h1>

    
    <div class="container">
        <div @click="router.push('/products/1')">Shirts</div>
        <div @click="router.push('/products/2')">pants</div>
        <div @click="router.push('/products/3')">jacket</div>
        <div @click="router.push('/products/4')">Caps</div>
    </div>

</template>
<style scoped>


.container {
  display: flex;
  padding-top: 150px;
  justify-content: center;
  justify-content: space-evenly;
  padding: auto;
}

.container div {
  padding: 30px;
  font-size: 100x;
  background-color: rgba(234, 226, 226, 0.5);
  font-size: 30px;
  cursor: pointer;
}


#home {
    color: black;
    text-align: center;
    padding-top: 30px;
}



</style>