<script setup lang="ts">
import LandingPage from './view/landingPage.vue';
import Navbar from './components/Navbar.vue';

</script>

<template>
  <div class="bg-gray-400">
  <main>

    <!-- <LandingPage /> -->
     <Navbar/>
    <router-view />

  </main>
  <Footer />
  </div>
</template>