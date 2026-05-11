<template>
  <div class="hero-wrap">
    <section class="section-shell hero-section">
      <div class="hero-copy">
        <p class="eyebrow">Web development studio</p>
        <h1>Welcome to Vida Tech</h1>
        <p>
          We build reliable, high-performance websites and custom web applications for businesses
          that need polished digital systems.
        </p>
        <div class="hero-actions">
          <router-link class="primary-link" to="/Contact">Start a project</router-link>
          <router-link class="secondary-link" to="/projects">View projects</router-link>
        </div>
      </div>

      <div class="hero-visual" aria-label="Vida Tech workspace preview">
        <img src="../assets/PhotoshopExtension_Image.png" alt="Vida Tech logo" />
        <div class="metric-card top">
          <strong>Responsive</strong>
          <span>Built for every screen</span>
        </div>
        <div class="metric-card bottom">
          <strong>Scalable</strong>
          <span>Ready for growth</span>
        </div>
      </div>
    </section>

    <section class="section-shell service-grid">
      <article v-for="service in services" :key="service.title" class="service-card">
        <img :src="service.image" :alt="service.alt" />
        <div>
          <h2>{{ service.title }}</h2>
          <p>{{ service.copy }}</p>
          <router-link v-if="service.to" :to="service.to">{{ service.link }}</router-link>
        </div>
      </article>
    </section>
  </div>
</template>

<script>
import downloadImage from '../assets/download.png'
import downImage from '../assets/down.png'
import contactImage from '../assets/downn.png'

export default {
  data() {
    return {
      services: [
        {
          title: 'Digital services',
          copy: 'Websites, web apps, interface design, and support shaped around business goals.',
          image: downloadImage,
          alt: 'Digital services illustration',
        },
        {
          title: 'About the studio',
          copy: 'Learn how Vida Tech approaches dependable, modern delivery from idea to launch.',
          image: downImage,
          alt: 'Team planning illustration',
          to: '/about',
          link: 'Learn more',
        },
        {
          title: 'Project support',
          copy: 'Have a website, app, or platform idea? Reach the team and start the conversation.',
          image: contactImage,
          alt: 'Contact support illustration',
          to: '/Contact',
          link: 'Contact us',
        },
      ],
    }
  },
}
</script>

<style scoped>
.hero-wrap {
  padding-bottom: 2rem;
}

.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(320px, 0.94fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
  min-height: calc(100vh - 76px);
  padding: 4.5rem 0;
}

.hero-copy h1 {
  color: var(--brand-ink);
  font-size: clamp(3rem, 7.5vw, 6.2rem);
  font-weight: 950;
  line-height: 0.96;
  max-width: 720px;
  margin-top: 0.75rem;
}

.hero-copy > p:not(.eyebrow) {
  color: var(--brand-muted);
  font-size: clamp(1.05rem, 2vw, 1.28rem);
  font-weight: 600;
  line-height: 1.7;
  max-width: 610px;
  margin-top: 1.3rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 2rem;
}

.hero-visual {
  position: relative;
  min-height: 460px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    linear-gradient(135deg, rgba(14, 124, 134, 0.95), rgba(16, 34, 54, 0.98)),
    url('../assets/code.jpeg') center / cover;
  box-shadow: 0 26px 70px rgba(16, 34, 54, 0.2);
}

.hero-visual::before {
  content: '';
  position: absolute;
  inset: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 8px;
}

.hero-visual img {
  width: min(56%, 260px);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.94);
  padding: 1.3rem;
  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.28);
}

.metric-card {
  position: absolute;
  width: min(210px, 44%);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.62);
  padding: 1rem;
  box-shadow: 0 14px 34px rgba(16, 34, 54, 0.18);
}

.metric-card.top {
  top: 2.1rem;
  right: 2.1rem;
}

.metric-card.bottom {
  bottom: 2.1rem;
  left: 2.1rem;
}

.metric-card strong {
  display: block;
  color: var(--brand-ink);
  font-weight: 900;
}

.metric-card span {
  color: var(--brand-muted);
  font-size: 0.9rem;
  font-weight: 700;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.service-card {
  display: grid;
  grid-template-rows: 190px 1fr;
  overflow: hidden;
  border: 1px solid var(--brand-line);
  border-radius: 8px;
  background: var(--brand-surface);
  box-shadow: 0 18px 45px rgba(16, 34, 54, 0.08);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 22px 50px rgba(16, 34, 54, 0.12);
}

.service-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.service-card div {
  padding: 1.35rem;
}

.service-card h2 {
  color: var(--brand-ink);
  font-size: 1.2rem;
  font-weight: 900;
}

.service-card p {
  color: var(--brand-muted);
  font-weight: 600;
  margin-top: 0.55rem;
}

.service-card a {
  display: inline-flex;
  color: var(--brand-accent-strong);
  font-weight: 900;
  margin-top: 1rem;
}

@media (max-width: 900px) {
  .hero-section {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-visual {
    min-height: 360px;
  }

  .service-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 540px) {
  .hero-section {
    padding: 3rem 0 2rem;
  }

  .hero-visual {
    min-height: 300px;
  }

  .metric-card {
    width: min(185px, 48%);
    padding: 0.85rem;
  }
}
</style>
