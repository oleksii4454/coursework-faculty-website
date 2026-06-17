<template>
  <div class="container section">
    <h1>Галерея зображень</h1>
    
    <div v-if="loading" class="loading">Завантаження фотографій...</div>

    <div v-else-if="images.length === 0" class="no-images">
      <p>Галерея поки що порожня.</p>
    </div>

    <div v-else class="gallery-grid">
      <div class="gallery-item" v-for="img in images" :key="img.id">
        <img :src="img.url" alt="Галерея ФІТР" loading="lazy" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const images = ref([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:5000/api/gallery');
    
    if (!response.ok) {
      throw new Error(`Помилка сервера: ${response.status}`);
    }
    
    images.value = await response.json();
  } catch (error) {
    console.error("Не вдалося завантажити галерею з сервера:", error);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin-top: 20px; }
.gallery-item { overflow: hidden; border-radius: 8px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05); height: 220px; }
.gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
.gallery-item img:hover { transform: scale(1.08); }
.loading, .no-images { text-align: center; padding: 40px; color: #718096; }
</style>