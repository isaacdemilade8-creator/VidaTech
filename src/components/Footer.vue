<template>
  <footer class="site-footer">
    <div class="section-shell footer-inner">
      <div>
        <strong>Vida Tech</strong>
        <p>Reliable websites, applications, and digital systems for growing teams.</p>
      </div>
      <span>&copy; Vida Tech 2026</span>
    </div>
  </footer>
</template>

<script>
export default {}
</script>

<style scoped>
.site-footer {
  background: var(--brand-ink);
  color: white;
  margin-top: 5rem;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 2.5rem 0;
}

strong {
  display: block;
  font-size: 1.1rem;
  font-weight: 900;
}

p,
span {
  color: rgba(255, 255, 255, 0.72);
}

p {
  max-width: 450px;
  margin-top: 0.35rem;
}

@media (max-width: 640px) {
  .footer-inner {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
