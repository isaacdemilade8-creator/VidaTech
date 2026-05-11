<template>
  <header class="section-heading section-shell">
    <p class="eyebrow">Vida Tech</p>
    <h1>{{ title }}</h1>
  </header>
</template>

<script>
export default {
  props: {
    title: String,
  },
}
</script>

<style scoped>
.section-heading {
  padding: 4.5rem 0 1.75rem;
}

.section-heading h1 {
  max-width: 760px;
  color: var(--brand-ink);
  font-size: clamp(2.35rem, 6vw, 4.75rem);
  font-weight: 900;
  line-height: 1.02;
  margin-top: 0.55rem;
}

@media (max-width: 640px) {
  .section-heading {
    padding-top: 3rem;
  }
}
</style>
