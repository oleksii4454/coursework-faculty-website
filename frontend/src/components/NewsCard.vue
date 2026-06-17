<template>
  <article class="news-card">
    <img :src="getImageUrl(news.image_url)" :alt="news.title" class="news-img" />
    
    <div class="news-body">
      <span class="news-date">{{ formatDate(news.created_at) }}</span>
      <h3 class="news-title">{{ news.title }}</h3>
      <p class="news-desc">{{ news.description }}</p>
    </div>
  </article>
</template>

<script setup>
defineProps({
  news: {
    type: Object,
    required: true
  }
});

const getImageUrl = (imgName) => {
  if (!imgName) {
    return 'https://picsum.photos/400/200?random=default';
  }
  
  if (imgName.startsWith('http')) {
    return imgName;
  }
  
  return `http://localhost:5000/uploads/${imgName}`;
};

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
</script>

<style scoped>
.news-card { 
  background: #fff; 
  border-radius: 8px; 
  box-shadow: 0 4px 15px rgba(0,0,0,0.05); 
  overflow: hidden; 
  transition: transform 0.3s, box-shadow 0.3s; 
  display: flex; 
  flex-direction: column; 
}
.news-card:hover { 
  transform: translateY(-5px); 
  box-shadow: 0 10px 25px rgba(0,0,0,0.15); 
}
.news-img { 
  width: 100%; 
  height: 200px; 
  object-fit: cover; 
  background-color: #edf2f7;
}
.news-body { padding: 20px; display: flex; flex-direction: column; flex-grow: 1; }
.news-date { font-size: 0.85rem; color: #a0aec0; font-weight: 500; }
.news-title { margin: 12px 0 8px 0; font-size: 1.25rem; color: #2d3748; line-height: 1.4; }
.news-desc { 
  color: #718096; 
  font-size: 0.95rem; 
  line-height: 1.5; 
  display: -webkit-box; 
  -line-clamp: 3; 
  -webkit-box-orient: vertical; 
  overflow: hidden; 
}
</style>