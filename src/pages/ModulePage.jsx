import { useParams, Link, useNavigate } from 'react-router-dom';
import { courseData } from '../data/courseData';
import './ModulePage.css';

function ModulePage() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const module = courseData.modules.find(m => m.id === parseInt(moduleId));
  const moduleIndex = courseData.modules.findIndex(m => m.id === parseInt(moduleId));

  if (!module) {
    return (
      <div className="not-found">
        <h1>Модуль не найден</h1>
        <Link to="/" className="btn btn-primary">На главную</Link>
      </div>
    );
  }

  const prevModule = moduleIndex > 0 ? courseData.modules[moduleIndex - 1] : null;
  const nextModule = moduleIndex < courseData.modules.length - 1 ? courseData.modules[moduleIndex + 1] : null;

  const totalLessons = module.weeks.reduce((acc, w) => acc + w.lessons.length, 0);
  const totalPractice = module.weeks.reduce((acc, w) => acc + w.lessons.filter(l => l.isPractice).length, 0);

  return (
    <div className="module-page animate-fade-in">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Главная</Link>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">{module.title}</span>
      </nav>

      {/* Module Header */}
      <header className="module-header">
        <div className="module-badge">Модуль {moduleIndex + 1}</div>
        <div className="module-icon-large">{module.icon}</div>
        <h1 className="module-title">{module.title}</h1>
        <p className="module-description">{module.description}</p>
        <div className="module-meta">
          <span className="meta-item">
            <span className="meta-icon">⏱️</span>
            {module.duration}
          </span>
          <span className="meta-item">
            <span className="meta-icon">📖</span>
            {totalLessons} уроков
          </span>
          <span className="meta-item">
            <span className="meta-icon">✍️</span>
            {totalPractice} практик
          </span>
        </div>
      </header>

      {/* Weeks Content */}
      <div className="weeks-container">
        {module.weeks.map((week, weekIndex) => (
          <section key={weekIndex} className="week-section">
            <h2 className="week-title">
              <span className="week-number">{weekIndex + 1}</span>
              {week.title}
            </h2>
            <div className="lessons-list stagger">
              {week.lessons.map((lesson, lessonIndex) => (
                <Link 
                  to={`/lesson/${lesson.id}`} 
                  key={lesson.id} 
                  className={`lesson-card ${lesson.isPractice ? 'practice' : ''}`}
                >
                  <div className="lesson-index">{lessonIndex + 1}</div>
                  <div className="lesson-content">
                    <h3 className="lesson-title">{lesson.title}</h3>
                    <p className="lesson-description">{lesson.description}</p>
                  </div>
                  <div className="lesson-meta">
                    {lesson.isPractice && (
                      <span className="tag practice">Практика</span>
                    )}
                    <span className="tag duration">{lesson.duration}</span>
                  </div>
                  <div className="lesson-arrow">→</div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Navigation */}
      <nav className="module-nav">
        {prevModule ? (
          <button 
            onClick={() => navigate(`/module/${prevModule.id}`)} 
            className="nav-btn prev"
          >
            <span className="nav-arrow">←</span>
            <div className="nav-content">
              <span className="nav-label">Предыдущий модуль</span>
              <span className="nav-title">{prevModule.title}</span>
            </div>
          </button>
        ) : <div></div>}
        
        {nextModule && (
          <button 
            onClick={() => navigate(`/module/${nextModule.id}`)} 
            className="nav-btn next"
          >
            <div className="nav-content">
              <span className="nav-label">Следующий модуль</span>
              <span className="nav-title">{nextModule.title}</span>
            </div>
            <span className="nav-arrow">→</span>
          </button>
        )}
      </nav>
    </div>
  );
}

export default ModulePage;

