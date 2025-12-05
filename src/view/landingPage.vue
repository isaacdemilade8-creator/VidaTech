<script>
import Grid from '@/components/Grid.vue'
import hero from '../components/hero.vue'
// import Navbar from '../components/Navbar.vue'
    export default {
  components: { Grid },
        
    }
</script>

<template>
    <div>
        <!-- <router-view> -->
       <!-- <Navbar /> -->
       <hero class="hero"/>
       <!-- <Grid /> -->
        <!-- </router-view> -->
    </div>
</template>

<style scoped>
.hero {
    margin-bottom: 5rem;
}
</style>