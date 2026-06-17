<template>
  <div>
    <section class="slider-section">
      <div class="slider" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
        <div class="slide" v-for="(slide, index) in slides" :key="index">
          <img :src="slide.img" :alt="slide.title" />
          <div class="slide-info">
            <h2>{{ slide.title }}</h2>
            <p>{{ slide.text }}</p>
          </div>
        </div>
      </div>
      <button class="slide-btn prev" @click="handlePrevClick">❮</button>
      <button class="slide-btn next" @click="handleNextClick">❯</button>
    </section>
    
    <div class="container welcome-box">
      <h1>Вітаємо на порталі факультету інформаційних технологій та робототехніки</h1>
      <p>Факультет інформаційних технологій та робототехніки — це простір інновацій, де створюється майбутнє. Нижче ви можете ознайомитися з найактуальнішими подіями нашого факультету.</p>
    </div>

    <section class="container home-news-section">
      <h2 class="section-title">Головні новини порталу</h2>
      
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Оновлення стрічки новин...</p>
      </div>
      
      <div class="news-grid">
        <NewsCard v-for="item in newsList" :key="item.id" :news="item" />
      </div>

    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import NewsCard from '../components/NewsCard.vue';

const currentSlide = ref(0);
const slides = ref([
  { title: 'Інновації майбутнього', text: 'Створюємо технології, які змінюють світ.', img: '/src/assets/innovations.jpg' },
  { title: 'Сучасне ІТ-навчання', text: 'Вивчай Web-технології та Data Science.', img: '/src/assets/rooms.jpg' },
]);

let autoPlayTimer = null;

const startAutoPlay = () => {
  stopAutoPlay(); 
  autoPlayTimer = setInterval(nextSlide, 5000);
};

const stopAutoPlay = () => {
  if (autoPlayTimer) clearInterval(autoPlayTimer);
};

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length;
};

const handleNextClick = () => {
  nextSlide();
  startAutoPlay();
};

const handlePrevClick = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length;
  startAutoPlay();
};

const newsList = ref([]);
const loading = ref(true);

const fetchTopNews = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/news');
    newsList.value = await response.json();
  } catch (error) {
    console.error("Помилка завантаження новин на головну сторінку:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  startAutoPlay();
  fetchTopNews();
});

onUnmounted(() => {
  stopAutoPlay();
});
</script>

<style scoped>
.container { margin: 20px;}
.slider-section { position: relative; overflow: hidden; height: 400px; background: #000; width: 100%; }
.slider { display: flex; transition: transform 0.5s ease-in-out; height: 100%; }
.slide { min-width: 100%; position: relative; height: 100%; }
.slide img { width: 100%; height: 100%; object-fit: cover; opacity: 0.6; }
.slide-info { position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%); color: white; text-align: center; width: 80%; }
.slide-info h2 { font-size: 2rem; margin-bottom: 10px; }
.slide-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 15px; cursor: pointer; z-index: 10; font-size: 1.2rem; border-radius: 3px; }
.slide-btn:hover { background: #3182ce; }
.prev { left: 10px; } .next { right: 10px; }

.welcome-box { padding: 40px 0 20px 0; text-align: center; }
.welcome-box h1 { color: #1a202c; font-size: 2.2rem; }
.welcome-box p { color: #4a5568; font-size: 1.1rem; max-width: 800px; margin: 15px auto 0 auto; line-height: 1.6; }

.home-news-section { padding-bottom: 60px; margin-top: 20px; }
.section-title { font-size: 1.8rem; color: #1a202c; margin-bottom: 35px; text-align: center; position: relative; padding-bottom: 15px; }

.section-title::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 80px; height: 4px; background-color: #3182ce; border-radius: 2px; }

.news-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 30px; }

.loading { text-align: center; padding: 40px 0; color: #718096; }
.spinner { border: 4px solid rgba(0, 0, 0, 0.1); width: 36px; height: 36px; border-radius: 50%; border-left-color: #3182ce; animation: spin 1s linear infinite; margin: 0 auto 15px auto; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

@media (max-width: 768px) {
  .slider-section { height: 250px; }
  .slide-info h2 { font-size: 1.4rem; }
  .welcome-box h1 { font-size: 1.7rem; }
  .news-grid { grid-template-columns: 1fr; gap: 20px; }
}
</style>