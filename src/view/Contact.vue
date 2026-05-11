<script>
import projectsHeading from '@/components/projects-heading.vue'

export default {
  components: { projectsHeading },
  data() {
    return {
      services: [
        {
          title: 'Website Development',
          copy: 'Responsive, fast, visually polished websites tailored to your brand.',
        },
        {
          title: 'Custom Web Applications',
          copy: 'Dashboards, workflow systems, and tools designed to solve operational challenges.',
        },
        {
          title: 'UI/UX Design',
          copy: 'Clean, intuitive interfaces that work smoothly across devices.',
        },
        {
          title: 'Maintenance and Support',
          copy: 'Continuous updates, performance monitoring, and long-term platform care.',
        },
        {
          title: 'API Integration and Automation',
          copy: 'Third-party service integrations and automation for simpler business processes.',
        },
      ],
    }
  },
}
</script>

<template>
  <div>
    <projectsHeading title="Start building with Vida Tech" />

    <section class="section-shell contact-layout">
      <div class="services-panel">
        <p class="eyebrow">Our services</p>
        <h2>Dependable web development services designed around growth.</h2>
        <p class="lead">
          We combine technical expertise with modern design principles to deliver solutions that are
          secure, scalable, and built to perform.
        </p>

        <div class="services-list">
          <article v-for="service in services" :key="service.title">
            <h3>{{ service.title }}</h3>
            <p>{{ service.copy }}</p>
          </article>
        </div>
      </div>

      <aside class="team-card">
        <img src="../assets/WIN_20251104_15_37_31_Pro.jpg" alt="Demilade Oyenuga" />
        <div>
          <span>Founder</span>
          <h3>Demilade Oyenuga</h3>
          <p>Web developer, CEO, and founder of Vida Tech.</p>
        </div>
      </aside>
    </section>
  </div>
</template>

<style scoped>
.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: clamp(1.5rem, 5vw, 3.5rem);
  align-items: start;
  padding-bottom: 4rem;
}

.services-panel {
  border: 1px solid var(--brand-line);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.82);
  padding: clamp(1.25rem, 4vw, 2rem);
  box-shadow: 0 18px 45px rgba(16, 34, 54, 0.08);
}

.services-panel h2 {
  color: var(--brand-ink);
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 900;
  line-height: 1.08;
  margin-top: 0.6rem;
}

.lead {
  color: var(--brand-muted);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.75;
  max-width: 720px;
  margin-top: 1rem;
}

.services-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  margin-top: 1.5rem;
}

.services-list article {
  border-radius: 8px;
  background: var(--brand-soft);
  border: 1px solid var(--brand-line);
  padding: 1rem;
}

.services-list h3 {
  color: var(--brand-ink);
  font-size: 1.02rem;
  font-weight: 900;
}

.services-list p {
  color: var(--brand-muted);
  font-weight: 600;
  line-height: 1.6;
  margin-top: 0.4rem;
}

.team-card {
  position: sticky;
  top: 96px;
  overflow: hidden;
  border: 1px solid var(--brand-line);
  border-radius: 8px;
  background: white;
  box-shadow: 0 20px 50px rgba(16, 34, 54, 0.1);
}

.team-card img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.team-card div {
  padding: 1.25rem;
}

.team-card span {
  color: var(--brand-accent-strong);
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.team-card h3 {
  color: var(--brand-ink);
  font-size: 1.35rem;
  font-weight: 900;
  margin-top: 0.25rem;
}

.team-card p {
  color: var(--brand-muted);
  font-weight: 600;
  margin-top: 0.4rem;
}

@media (max-width: 900px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }

  .team-card {
    position: static;
    max-width: 420px;
  }
}

@media (max-width: 640px) {
  .services-list {
    grid-template-columns: 1fr;
  }
}
</style>
