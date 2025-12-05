<template>
    <div>
        <h1 class="text-6xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6 head">{{ title }}</h1>
    </div>
</template>

<script>
    export default {
        props: {
            title: String
        }
    }
</script>

<style scoped>
.head {
    margin-left: 3rem;
    margin-top: 2rem;
}
</style>