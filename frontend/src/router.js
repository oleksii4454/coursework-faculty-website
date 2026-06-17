import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import AboutView from './views/AboutView.vue';
import GalleryView from './views/GalleryView.vue';
import NewsView from './views/NewsView.vue';
import ContactsView from './views/ContactsView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/gallery', name: 'gallery', component: GalleryView },
  { path: '/news', name: 'news', component: NewsView },
  { path: '/contacts', name: 'contacts', component: ContactsView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;