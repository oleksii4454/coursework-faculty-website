<template>
  <div class="app-container">
    <header class="header">
      <div class="header-content container">
        <router-link to="/" class="logo" @click="closeMenu">
          <span class="logo-icon"><img src="./assets/nupp-logo.webp"></img></span>
          <span class="logo-text">ФІТР</span>
        </router-link>
        
        <button class="burger-menu" @click="isMenuOpen = !isMenuOpen">☰</button>
        
        <nav class="nav-menu" :class="{ 'nav-open': isMenuOpen }">
          <router-link to="/about" @click="closeMenu">Про сайт</router-link>
          <router-link to="/gallery" @click="closeMenu">Галерея</router-link>
          <router-link to="/news" @click="closeMenu">Новини</router-link>
          <router-link to="/contacts" @click="closeMenu">Контакти</router-link>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      <div class="container footer-content">
        <p>2026 - Факультет інформаційних технологій та робототехніки</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const isMenuOpen = ref(false);
const closeMenu = () => { isMenuOpen.value = false; };
</script>

<style scoped>
:global(body) {
  margin: 0;
  padding: 0;
}

.container { width: 90%; max-width: 1200px; margin: 0 auto; }
.app-container { font-family: 'Segoe UI', Roboto, sans-serif; color: #333; display: flex; flex-direction: column; min-height: 100vh; }
.main-content { margin-top: 70px; flex: 1; }
.section { padding: 40px 0; }

/* HEADER */
.header { background: #292464; color: #fff; position: fixed; width: 100%; top: 0; z-index: 1000; box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
.header-content { display: flex; justify-content: space-between; align-items: center; padding: 15px 0; }
.logo { display: flex; align-items: center; gap: 10px; font-size: 1.5rem; font-weight: bold; color: white; text-decoration: none; }
.logo-icon img { height: 64px; width: 64px; }
.nav-menu a { color: #fff; text-decoration: none; margin-left: 20px; transition: color 0.3s; padding: 5px 10px; }
.nav-menu a:hover, .nav-menu .router-link-active { color: #3182ce; } /* Підсвітка активного пункту меню */
.burger-menu { display: none; background: none; border: none; color: white; font-size: 1.8rem; cursor: pointer; }

/* FOOTER */
.footer { background: #292464; color: #a0aec0; text-align: center; padding: 20px 0; margin-top: auto; }

@media (max-width: 768px) {
  .burger-menu { display: block; }
  .nav-menu { display: none; flex-direction: column; position: absolute; top: 100px; left: 0; width: 100%; background: #1d1946; padding: 20px 0; }
  .nav-menu.nav-open { display: flex; }
  .nav-menu a { margin: 10px 0; text-align: center; }
}
</style>