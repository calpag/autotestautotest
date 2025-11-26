import { Link } from 'react-router-dom';
import { courseData, getTotalLessons, getTotalDuration } from '../data/courseData';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge">
          <span className="badge-icon">🎓</span>
          <span>Практический курс</span>
        </div>
        <h1 className="hero-title">
          <span className="gradient-text">Автоматизация тестирования</span>
          <br />
          на Python
        </h1>
        <p className="hero-description">
          {courseData.description}
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">{courseData.modules.length}</span>
            <span className="stat-label">модулей</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">{getTotalLessons()}</span>
            <span className="stat-label">уроков</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">{getTotalDuration()}</span>
            <span className="stat-label">контента</span>
          </div>
        </div>
        <div className="hero-actions">
          <Link to="/module/1" className="btn btn-primary">
            <span>Начать обучение</span>
            <span className="btn-arrow">→</span>
          </Link>
          <a href="#modules" className="btn btn-secondary">
            Программа курса
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Для начинающих</h3>
            <p>Курс создан для тестировщиков без опыта в программировании. Начинаем с самых основ.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Практика</h3>
            <p>Каждый модуль содержит практические задания на реальных API и сайтах.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧪</div>
            <h3>Pytest & Selenium</h3>
            <p>Освоите главные инструменты: pytest для тестов, Selenium для UI, requests для API.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Page Object</h3>
            <p>Научитесь писать поддерживаемые тесты с паттерном Page Object Model.</p>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="modules-section" id="modules">
        <h2 className="section-title">
          <span className="section-icon">📚</span>
          Программа курса
        </h2>
        <div className="modules-timeline stagger">
          {courseData.modules.map((module, index) => (
            <Link to={`/module/${module.id}`} key={module.id} className="module-card">
              <div className="module-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="module-icon">{module.icon}</div>
              <div className="module-content">
                <div className="module-header">
                  <h3 className="module-title">{module.title}</h3>
                  <span className="module-duration">{module.duration}</span>
                </div>
                <p className="module-description">{module.description}</p>
                <div className="module-stats">
                  <span className="module-stat">
                    <span className="stat-icon">📖</span>
                    {module.weeks.reduce((acc, w) => acc + w.lessons.length, 0)} уроков
                  </span>
                  <span className="module-stat">
                    <span className="stat-icon">✍️</span>
                    {module.weeks.reduce((acc, w) => acc + w.lessons.filter(l => l.isPractice).length, 0)} практик
                  </span>
                </div>
              </div>
              <div className="module-arrow">→</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Additional Topics */}
      <section className="additional-section">
        <h2 className="section-title">
          <span className="section-icon">✨</span>
          Дополнительные темы
        </h2>
        <p className="section-description">
          Опциональные материалы для углубления знаний
        </p>
        <div className="additional-grid">
          {courseData.additionalTopics.map((topic, index) => (
            <div key={index} className="additional-card">
              <h4>{topic.title}</h4>
              <p>{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="resources-section">
        <h2 className="section-title">
          <span className="section-icon">🔗</span>
          Полезные ресурсы
        </h2>
        <div className="resources-grid">
          {courseData.resources.map((resource, index) => (
            <a 
              key={index} 
              href={resource.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="resource-card"
            >
              <span className="resource-type">{resource.type}</span>
              <span className="resource-name">{resource.name}</span>
              <span className="resource-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Готовы начать?</h2>
          <p>Начните изучение автоматизации тестирования прямо сейчас</p>
          <Link to="/module/1" className="btn btn-primary">
            Перейти к первому модулю →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

