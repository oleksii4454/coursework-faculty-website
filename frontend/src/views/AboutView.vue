<template>
  <div class="container section animate-fade-in">
    <header class="about-header">
      <h1>Про веб-портал факультету інформаційних технологій та робототехніки</h1>
    </header>

    <section class="about-grid-two">
      <div class="info-card main-purpose">
        <h2>Призначення платформи</h2>
        <p>
          Цей веб-портал спроєктовано у рамках курсової роботи з веб-програмування та дизайну.
        </p>
        <p>
          Головна мета проєкту - спрощення процесу отримання інформації про новини факультету.
        </p>
      </div>

      <div class="info-card architecture-highlights">
        <h2>Архітектурні особливості</h2>
        <ul>
          <li>Повний розділ клієнтської та серверної логіки, що дозволяє масштабувати систему незалежно.</li>
          <li>Забезпечує миттєву навігацію між сторінками без перезавантаження браузера.</li>
          <li>Безпечний обмін даними, захищений від SQL-ін'єкцій завдяки параметризованим запитам.</li>
        </ul>
      </div>
    </section>

    <section class="tech-stack-section">
      <h2 class="section-title">Використаний стек технологій (Tech Stack)</h2>
      
      <div class="tech-grid">
        <div class="tech-card client">
          <h3>Клієнтська частина</h3>
          <h4>Vue.js 3</h4>
          <p>Сучасний фреймворк для створення динамічних інтерфейсів. Використано компонентно-орієнтований підхід та екосистему Vite.</p>
        </div>

        <div class="tech-card server">
          <h3>Серверна частина</h3>
          <h4>Node.js / Express.js</h4>
          <p>Високопродуктивна серверна платформа. Побудовано гнучкий REST API з розділенням маршрутів та контролером для бази даних.</p>
        </div>

        <div class="tech-card db">
          <h3>Рівень бази даних</h3>
          <h4>PostgreSQL</h4>
          <p>Реляційна база даних корпоративного рівня. Оптимізована через систему пулу з'єднань (Connection Pooling) для високих навантажень.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section { padding: 60px 0; }

.about-header { text-align: center; margin-bottom: 50px; }
.about-header h1 { font-size: 2.6rem; color: #1a202c; margin-bottom: 10px; }
.subtitle { font-size: 1.2rem; color: #718096; max-width: 700px; margin: 0 auto; line-height: 1.5; }
.accent-line { width: 100px;height: 4px; background: #3182ce; margin: 20px auto 0 auto; border-radius: 2px; }

.about-grid-two { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 60px; }
.info-card { background: #ffffff; padding: 35px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.03); border: 1px solid #edf2f7; }
.info-card h2 { font-size: 1.5rem; color: #2d3748; margin-bottom: 20px; }
.info-card p { color: #4a5568; line-height: 1.7; font-size: 1.05rem; margin-bottom: 15px; }
.info-card p:last-child { margin-bottom: 0; }
.info-card ul { list-style: none; padding: 0; }
.info-card ul li { position: relative; padding-left: 25px; margin-bottom: 15px; color: #4a5568; line-height: 1.6; }
.info-card ul li::before { content: "✔"; position: absolute; left: 0; color: #3182ce; font-weight: bold; }

.tech-stack-section { margin-bottom: 60px; }
.section-title { font-size: 1.8rem; color: #1a202c; text-align: center; margin-bottom: 40px; }
.tech-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 25px; }
.tech-card { background: #ffffff; padding: 30px; border-radius: 10px; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.02); border-top: 4px solid #e2e8f0; transition: transform 0.3s, box-shadow 0.3s; }
.tech-card:hover { transform: translateY(-5px); box-shadow: 0 12px 25px rgba(0,0,0,0.08); }

.tech-card.client { border-top-color: #42b883; }
.tech-card.server { border-top-color: #8cc84b; }
.tech-card.db { border-top-color: #336791; }

.tech-icon { font-size: 2.5rem; margin-bottom: 15px; }
.tech-card h3 { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; color: #a0aec0; margin-bottom: 5px; }
.tech-card h4 { font-size: 1.3rem; color: #2d3748; margin-bottom: 15px; }
.tech-card p { color: #718096; font-size: 0.95rem; line-height: 1.6; }

.animate-fade-in { animation: fadeIn 0.6s ease-out forwards; }

@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 768px) { .about-grid-two { grid-template-columns: 1fr; gap: 20px; } .about-header h1 {font-size: 2rem;} .section {padding: 30px 0;} }
</style>