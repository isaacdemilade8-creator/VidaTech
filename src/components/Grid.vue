<template>
  <div class="project-grid section-shell">
    <article v-for="project in projects" :key="project.title" class="project-card">
      <a :href="project.url" target="_blank" rel="noreferrer">
        <img :src="project.image" :alt="project.alt" />
        <div class="project-info">
          <span>{{ project.type }}</span>
          <h2>{{ project.title }}</h2>
          <p>{{ project.copy }}</p>
        </div>
      </a>
    </article>
  </div>
</template>

<script>
import libraryImage from '../assets/LIBRARY.png'
import weatherImage from '../assets/weather.png'
import adviceImage from '../assets/advice.png'
import entertainmentImage from '../assets/entertainmenthub.png'
import cbt from '../assets/cbt.png'

export default {
  data() {
    return {
      projects: [
        {
          title: 'VidaTech Library',
          type: 'Web app',
          copy: 'A clean reading and library experience with fast navigation.',
          image: libraryImage,
          alt: 'VidaTech Library project screenshot',
          url: 'https://vidatech-library.netlify.app/',
        },
        {
          title: 'Your Weather Pal',
          type: 'Utility app',
          copy: 'Weather information presented in a quick, friendly interface.',
          image: weatherImage,
          alt: 'Weather app project screenshot',
          url: 'https://yourweatherpal.netlify.app/',
        },
        {
          title: 'Entertainment Hub',
          type: 'Media app',
          copy: 'A visual hub for discovering entertainment content.',
          image: entertainmentImage,
          alt: 'Entertainment Hub project screenshot',
          url: 'https://entertainment-hubby.netlify.app/',
        },
        {
          title: 'CBT-web application',
          type: 'Examination',
          copy: 'A secured site for examinations',
          image: cbt,
          alt: 'cbt site picture',
          url: 'https://cbt-app.free.laravel.cloud/',
        },
      ],
    }
  },
}
</script>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;
  padding-bottom: 3rem;
}

.project-card {
  border: 1px solid var(--brand-line);
  border-radius: 8px;
  overflow: hidden;
  background: white;
  box-shadow: 0 20px 50px rgba(16, 34, 54, 0.08);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 26px 56px rgba(16, 34, 54, 0.14);
}

.project-card a {
  display: grid;
  grid-template-rows: minmax(240px, 320px) 1fr;
  height: 100%;
}

.project-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #e9f0f4;
}

.project-info {
  padding: 1.35rem;
}

.project-info span {
  color: var(--brand-accent-strong);
  font-size: 0.76rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.project-info h2 {
  color: var(--brand-ink);
  font-size: clamp(1.35rem, 3vw, 2rem);
  font-weight: 900;
  margin-top: 0.35rem;
}

.project-info p {
  color: var(--brand-muted);
  font-weight: 600;
  margin-top: 0.45rem;
}

@media (max-width: 760px) {
  .project-grid {
    grid-template-columns: 1fr;
  }

  .project-card a {
    grid-template-rows: 220px 1fr;
  }
}
</style>
