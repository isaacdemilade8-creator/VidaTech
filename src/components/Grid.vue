<template>
    <div class="container">
    <div class="sub-container">
        <div class="divs"><a href="https://vidatech-library.netlify.app/" target="_blank"><img src="../assets/LIBRARY.png" alt=""></a></div>
        <div class="divs"><a href="https://yourweatherpal.netlify.app/" target="_blank"><img src="../assets/weather.png" alt=""></a></div>
        <div class="divs"><a href="https://advise-creator.netlify.app/" target="_blank"><img src="../assets/advice.png" alt=""></a></div>
    </div>
    <div class="sub-container">
        <div class="divs"><a href="https://entertainment-hubby.netlify.app/" target="_blank"><img src="../assets/entertainmenthub.png" alt=""></a></div>
        <div class="divs"><a href="https://yourweatherpal.netlify.app/" target="_blank"><img src="../assets/weather.png" alt=""></a></div>
        <div class="divs"><a href="https://advise-creator.netlify.app/" target="_blank"><img src="../assets/advice.png" alt=""></a></div>
    </div>
    <div class="sub-container">
        <div class="divs"><a href="https://vidatech-library.netlify.app/" target="_blank"><img src="../assets/LIBRARY.png" alt=""></a></div>
        <div class="divs"><a href="https://yourweatherpal.netlify.app/" target="_blank"><img src="../assets/weather.png" alt=""></a></div>
        <div class="divs"><a href="https://advise-creator.netlify.app/" target="_blank"><img src="../assets/advice.png" alt=""></a></div>
    </div>
    </div>
</template>

<script>
    export default {
        
    }
</script>

<style scoped>
.container {
    justify-self: center;
    align-items: center;
    justify-content: space-around;
}
.sub-container {
    /* border: 2px solid blue; */
    justify-self: center;
    align-items: center;
    display: flex;
    justify-content: space-around;
    height: 25rem;
    border-radius: 8px;
}
.divs {
    /* border: 2px solid red; */
    box-shadow: 0 10px 10px rgba(0, 0, 0, 0.5);
    height: 90%;
    width: 30%;
    border-radius: 8px;
}
img {
    width: 100%;
    height: 100%;
    border-radius: 8px;
    object-fit: cover;
}
</style>