<script>
import Grid from '@/components/Grid.vue'
import projectsHeading from '@/components/projects-heading.vue'

export default {
  components: { Grid, projectsHeading },
}
</script>

<template>
  <div>
    <projectsHeading title="View past projects" />
    <section class="section-shell intro">
      <p>
        A selection of deployed web projects, each focused on clear interfaces, responsive layouts,
        and practical user flows.
      </p>
    </section>
    <Grid />
  </div>
</template>

<style scoped>
.intro {
  padding-bottom: 1.5rem;
}

.intro p {
  max-width: 680px;
  color: var(--brand-muted);
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.7;
}
</style>
