<script setup>
import { useRouter} from 'vue-router';



const router = useRouter()
</script>

<template>
      <h1 id="home">Simple store</h1>

    
    <div class="container">
        <div @click="router.push('/products/1')">Shirts</div>
        <div @click="router.push('/products/2')">pants</div>
        <div>jacket</div>
        <div>Caps</div>
    </div>

</template>
<style scoped>


.container {
  display: flex;
  padding-top: 150px;
  justify-content: center;
  justify-content: space-evenly;
  /*background-color: green;*/
  padding: auto;
}

.container div {
  padding: 30px;
  font-size: 100x;
  background-color: rgba(0, 0, 0, 0.5);
  font-size: 30px;
}


#home {
    color: black;
    text-align: center;
    padding-top: 30px;

}



</style>