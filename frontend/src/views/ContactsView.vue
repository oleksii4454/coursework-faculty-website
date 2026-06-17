<template>
  <div class="container section">
    <h1>Контакти</h1>
    <div class="contacts-wrapper">
      <div class="contacts-info">
        <p><strong>Адреса:</strong> просп. Віталія Грицаєнка, 24, корпус Л</p>
        <p><strong>Телефон:</strong> +38 (096) 622-68-01</p>
        <p><strong>Email:</strong> f.itr@nupp.edu.ua</p>
      </div>
      <div class="map-container">
        <iframe 
          src="https://maps.google.com/maps?width=600&height=400&hl=en&q=national%20university%20poltava%20polytechnic&t=&z=13&ie=UTF8&iwloc=B&output=embed" 
          width="100%" 
          height="300" 
          style="border:0;" 
          allowfullscreen=false
          loading="lazy">
        </iframe>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contacts-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-top: 20px; }
.map-container { border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
@media (max-width: 768px) { .contacts-wrapper { grid-template-columns: 1fr; } }
</style>