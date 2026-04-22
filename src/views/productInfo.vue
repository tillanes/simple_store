    <script setup>
    import { useRoute, useRouter } from 'vue-router'
    import { clothes } from '../data.js'
    import { useCart } from '../stores/cart.js'
    import cartC from '../components/shoppingchart.vue'
    defineProps(['item'])
    const route = useRoute();

    const router = useRouter(); 
    const store = useCart();

   

    const item = clothes[route.params.categoryID]
    .find(i => i.id === Number(route.params.id));

    
    </script>

    <template>
        <i @click="router.back()"class="pi pi-arrow-left" id="arrow" ></i>
        <h1 id="name">{{ item.name }}</h1>
        <cartC id="cart"></cartC>
        <img id="image":src="item.img" />
        <div id="info">
            <strong>{{ item.price }}</strong>
            <strong><p>{{ item.description }}</p></strong>
            <p v-for="(mat, index) in item.material" :key="index">
                {{ mat }}
            </p>
            <button id="knapp" @click="store.addItem(item)">Add to cart</button>
        </div>
        
    </template>

    <style scoped>
    #name{
        text-align: center;
    }
    #image{
        padding-top: 30px;
        width: 250px;
        height: auto;
        margin-left:265px;
    }
    #info{
        float: right;
        padding-right: 275px;
        padding-top: 75px;
    }
    #knapp{
        font-size: 17px;
    }
    #arrow{
        position: relative;
        font-size: 30px;
        left: 20px;
        top: 15px;
    }
    </style>