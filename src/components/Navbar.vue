<template>
  <nav class="site-nav">
    <div class="nav-inner">
      <router-link to="/" class="brand" @click="isOpen = false">
        <img src="../assets/PhotoshopExtension_Image.png" alt="Vida Tech logo" />
        <span>Vida Tech</span>
      </router-link>

      <div class="nav-links" :class="{ open: isOpen }">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to" @click="isOpen = false">
          {{ item.label }}
        </router-link>
      </div>

      <router-link to="/Contact" class="nav-cta">Start a project</router-link>

      <button
        class="menu-button"
        type="button"
        :aria-expanded="isOpen"
        aria-label="Toggle navigation"
        @click="isOpen = !isOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/Contact', label: 'Contact' },
]
</script>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(248, 251, 253, 0.9);
  border-bottom: 1px solid rgba(220, 229, 239, 0.9);
  backdrop-filter: blur(18px);
}

.nav-inner {
  width: min(1120px, calc(100% - 2rem));
  min-height: 76px;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--brand-ink);
  font-size: 1.05rem;
  font-weight: 900;
}

.brand img {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  object-fit: contain;
  background: white;
  border: 1px solid var(--brand-line);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.nav-links a {
  border-radius: 8px;
  color: var(--brand-muted);
  font-size: 0.95rem;
  font-weight: 800;
  padding: 0.65rem 0.85rem;
  transition:
    background 160ms ease,
    color 160ms ease;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  background: rgba(14, 124, 134, 0.1);
  color: var(--brand-accent-strong);
}

.nav-cta {
  border-radius: 8px;
  background: var(--brand-ink);
  color: white;
  font-weight: 800;
  padding: 0.7rem 1rem;
  transition:
    transform 160ms ease,
    background 160ms ease;
}

.nav-cta:hover {
  background: var(--brand-accent-strong);
  transform: translateY(-2px);
}

.menu-button {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--brand-line);
  border-radius: 8px;
  background: white;
  color: var(--brand-ink);
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
}

.menu-button span {
  width: 18px;
  height: 2px;
  border-radius: 99px;
  background: currentColor;
}

@media (max-width: 760px) {
  .nav-inner {
    width: min(100% - 1rem, 1120px);
    min-height: 68px;
  }

  .nav-links {
    position: absolute;
    top: calc(100% + 1px);
    left: 0.5rem;
    right: 0.5rem;
    display: none;
    background: white;
    border: 1px solid var(--brand-line);
    border-radius: 8px;
    box-shadow: 0 18px 40px rgba(16, 34, 54, 0.12);
    padding: 0.5rem;
  }

  .nav-links.open {
    display: grid;
  }

  .nav-links a {
    padding: 0.9rem 1rem;
  }

  .nav-cta {
    display: none;
  }

  .menu-button {
    display: inline-flex;
  }
}
</style>
