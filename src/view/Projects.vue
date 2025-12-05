<script>
import Grid from '@/components/Grid.vue';
import projectsHeading from '@/components/projects-heading.vue';
    export default {
        components: { Grid, projectsHeading }
    }
</script>

<template>
    <div>
        <projectsHeading title="View past projects" />
        <Grid  />
    </div>
</template>

<style lang="scss" scoped>

</style>