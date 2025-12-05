<template>
  <!-- <div class="w-full text-center px-4 md:px-10">
  <div class="mt-12 flex flex-wrap justify-center gap-6 px-4">
    <div class="w-full sm:w-[45%] lg:w-[30%] rounded-xl shadow-xl p-6">
  <div class="container w-full text-center px-4 md:px-10">
    <div class="some">
    <img class="img1 h-32 mx-auto max-w-full" src="../assets/PhotoshopExtension_Image.png" alt="">
    <projectsHeading title="Welcome to Vida Tech" class="bsa" />
    </div>
    <p class="text-xl text-gray-700 mb-4 font-medium"> Vida Tech is a corporate web development company dedicated to building reliable, high-performance digital solutions. </p>
    <div class="div mt-12 flex flex-wrap justify-center gap-6 px-4">
      <div class="subclass w-full sm:w-[45%] lg:w-[30%] rounded-xl shadow-xl p-6"><img class="img2 w-full h-auto mb-4" src="../assets/download.png" alt=""><p>At vida Tech we offer all kinds of digital services like web development, web design and so on</p></div>
      <div class="subclass w-full sm:w-[45%] lg:w-[30%] rounded-xl shadow-xl p-6"><img class="img2 w-full h-auto mb-4" src="../assets/down.png" alt=""><p>Learn more about Vida Tech</p><router-link class="router" to="/about">learn more</router-link></div>
      <div class="subclass w-full sm:w-[45%] lg:w-[30%] rounded-xl shadow-xl p-6"><img class="img2 w-full h-auto mb-4" src="../assets/downn.png" alt=""><p>need anything? contact the team</p><router-link class="router" to="/contact">contact</router-link></div>
    </div>
  </div>
    </div>
  </div>
</div> -->
<div class="w-full text-center px-4 pt-10">

  <div class="flex flex-col items-center gap-4">
    <img class="h-32 mx-auto max-w-full" src="../assets/PhotoshopExtension_Image.png" alt="">
    <projectsHeading title="Welcome to Vida Tech" class="bsa" />
  </div>

  <p class="text-xl text-gray-700 mb-4 font-medium">
    Vida Tech is a corporate web development company dedicated to building reliable, high-performance digital solutions.
  </p>

  <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">

    <div class="w-full rounded-xl shadow-xl p-6">
      <img class="w-full h-auto mb-4" src="../assets/download.png" alt="">
      <p>At Vida Tech we offer all kinds of digital services like web development, web design and so on</p>
    </div>

    <div class="w-full rounded-xl shadow-xl p-6">
      <img class="w-full h-auto mb-4" src="../assets/down.png" alt="">
      <p>Learn more about Vida Tech</p>
      <router-link class="text-blue-600" to="/about">learn more</router-link>
    </div>

    <div class="w-full rounded-xl shadow-xl p-6">
      <img class="w-full h-auto mb-4" src="../assets/downn.png" alt="">
      <p>Need anything? contact the team</p>
      <router-link class="text-blue-600" to="/contact">contact</router-link>
    </div>

  </div>
</div>
</template>

<script>
  export default {
    
  }
</script>

<style scoped>
.container {
  /* position: relative; */
  /* bottom: 40rem; */
  /* height: 100vh; */
  width: 100%;
  justify-self: center;
  justify-content: center;
  text-align: center;
  align-items: center;
  align-content: center;
  padding-bottom: 10rem;
  /* border: 2px solid red ; */
}
.img1 {
  justify-self: center;
  /* border: 2px solid gold; */
  height: 10rem;
}
.img2 {
  width: 100%;
  height: 70%;
  margin-bottom: 2rem;
}
.div {
  margin-top: 5rem;
  /* border: 2px solid red; */
  /* height: 25rem; */
  border-radius: 12px;
  /* display: flex; */
  /* flex-wrap: wrap; */
  /* gap: 5%; */
  align-items: center;
  justify-content: center;
  padding: 0 2.5% 0 2.5%;
}
.subclass {
  /* border: 2px solid blue; */
  /* height: 90%; */
  /* width: 30%; */
  border-radius: 12px;
  box-shadow: 2px 2px 10px 10px rgba(0, 0, 0, 0.3);
  padding: 2rem;
}
.subclass:hover {
  cursor: pointer;
}
.router {
  color: blue;
}
.router:hover {
  color: rgb(52, 52, 255);
}
.router:active {
  color: red;
}
</style>