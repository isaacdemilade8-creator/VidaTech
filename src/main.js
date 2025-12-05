import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Navbar from './components/Navbar.vue'  
import hero from './components/hero.vue'  
import landingPage from './view/landingPage.vue'
import about from '@/view/about.vue';
import Grid from './components/Grid.vue'
import contacts from './view/Contact.vue';
import projectsHeading from './components/projects-heading.vue'
import Footer from './components/Footer.vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.component('Navbar', Navbar)
app.component('hero', hero)
app.component('Grid', Grid)
app.component('about', about)
app.component('contacts', contacts)
app.component('landingPage', landingPage)
app.use(createPinia())
app.use(router)
app.component('projectsHeading', projectsHeading)
app.component('Footer', Footer)

app.mount('#app')
