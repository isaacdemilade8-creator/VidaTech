<script>
import projectsHeading from '@/components/projects-heading.vue'

export default {
  components: { projectsHeading },
}
</script>

<template>
  <div>
    <projectsHeading title="Learn more about Vida Tech" />
    <section class="section-shell about-section">
      <div class="about-copy">
        <p class="eyebrow">About us</p>
        <h2>Practical web technology for businesses that want to move faster.</h2>
        <p>
          Vida Tech is a corporate web development company dedicated to building reliable,
          high-performance digital solutions for businesses of all sizes.
        </p>
        <p>
          We create modern websites, custom web applications, and scalable online platforms that
          help organizations operate efficiently and make a strong impact on the web.
        </p>
      </div>

      <div class="values-panel">
        <article>
          <span>01</span>
          <h3>Clear communication</h3>
          <p>
            Every project starts with understanding the business goal and shaping a focused delivery
            path.
          </p>
        </article>
        <article>
          <span>02</span>
          <h3>Reliable delivery</h3>
          <p>
            We prioritize responsive, secure, maintainable products that are easy to manage after
            launch.
          </p>
        </article>
        <article>
          <span>03</span>
          <h3>Long-term support</h3>
          <p>
            Our work continues through improvements, performance checks, and practical ongoing
            guidance.
          </p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-section {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
  padding: 1rem 0 4rem;
}

.about-copy h2 {
  color: var(--brand-ink);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 900;
  line-height: 1.08;
  margin-top: 0.7rem;
}

.about-copy p:not(.eyebrow) {
  color: var(--brand-muted);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.8;
  margin-top: 1.1rem;
}

.values-panel {
  display: grid;
  gap: 0.85rem;
}

.values-panel article {
  border: 1px solid var(--brand-line);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.82);
  padding: 1.25rem;
  box-shadow: 0 16px 38px rgba(16, 34, 54, 0.07);
}

.values-panel span {
  color: var(--brand-warm);
  font-weight: 950;
}

.values-panel h3 {
  color: var(--brand-ink);
  font-size: 1.2rem;
  font-weight: 900;
  margin-top: 0.25rem;
}

.values-panel p {
  color: var(--brand-muted);
  font-weight: 600;
  line-height: 1.65;
  margin-top: 0.4rem;
}

@media (max-width: 850px) {
  .about-section {
    grid-template-columns: 1fr;
  }
}
</style>
