<template>
  <div class="container section">
    <h1>Останні новини факультету</h1>

    <div class="search-container">
      <div class="search-box">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Пошук новин..." 
          @keyup.enter="handleSearch"
          class="search-input"
        />
        <button v-if="searchQuery" @click="clearSearch" class="clear-btn">✕</button>
        <button @click="handleSearch" class="search-btn">Знайти</button>
      </div>
    </div>
    
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Завантаження новин...</p>
    </div>
    
    <div v-else-if="newsList.length === 0" class="no-results">
      <p>За вашим запитом <strong>"{{ searchQuery }}"</strong> нічого не знайдено.</p>
      <button @click="clearSearch" class="reset-btn">Показати всі новини</button>
    </div>

    <div v-else class="news-grid">
      <NewsCard v-for="item in newsList" :key="item.id" :news="item" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import NewsCard from '../components/NewsCard.vue';

const newsList = ref([]);
const loading = ref(true);
const searchQuery = ref('');

const fetchNews = async (search = '') => {
  loading.value = true;
  try {
    let url = 'http://localhost:5000/api/news';
    if (search.trim() !== '') {
      url += `?search=${encodeURIComponent(search.trim())}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Помилка завантаження');
    
    newsList.value = await response.json();
  } catch (error) {
    console.error("Не вдалося завантажити новини:", error);
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  fetchNews(searchQuery.value);
};

const clearSearch = () => {
  searchQuery.value = '';
  fetchNews();
};

onMounted(() => {
  fetchNews();
});
</script>

<style scoped>
.section { padding: 40px 0; }

.search-container { margin: 20px 0 30px 0; display: flex; justify-content: center; }
.search-box { display: flex; position: relative; width: 100%; max-width: 500px; }
.search-input { width: 100%; padding: 12px 45px 12px 15px; font-size: 1rem; border: 2px solid #e2e8f0; border-radius: 6px 0 0 6px; outline: none; transition: border-color 0.2s; }
.search-input:focus { border-color: #3182ce; }
.clear-btn { position: absolute; right: 100px; top: 50%; transform: translateY(-50%); background: none; border: none; color: #a0aec0; font-size: 1.1rem; cursor: pointer; padding: 5px; }
.clear-btn:hover { color: #4a5568; }
.search-btn {background: #3182ce; color: white; border: none; padding: 0 20px; font-size: 1rem; cursor: pointer; border-radius: 0 6px 6px 0; transition: background 0.2s; }
.search-btn:hover { background: #2b6cb0; }

.news-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 25px; margin-top: 20px; }

.loading { text-align: center; padding: 40px 0; color: #718096; }
.spinner { border: 4px solid rgba(0, 0, 0, 0.1); width: 36px; height: 36px; border-radius: 50%; border-left-color: #3182ce; animation: spin 1s linear infinite; margin: 0 auto 15px auto; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

.no-results { text-align: center; padding: 5px; color: #4a5568; background: #f7fafc; border-radius: 8px; border: 1px dashed #e2e8f0; }
.reset-btn { margin-top: 15px; background: #edf2f7; color: #2d3748; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-weight: 500; }
.reset-btn:hover { background: #e2e8f0; }
</style>