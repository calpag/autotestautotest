import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { courseData } from '../data/courseData';
import lessonContent from '../data/lessonContent';
import { lessonContent2 } from '../data/lessonContent2';
import { lessonContent3 } from '../data/lessonContent3';
import { lessonContent4 } from '../data/lessonContent4';
import { lessonContent5 } from '../data/lessonContent5';
import './LessonPage.css';

// Объединяем весь контент
const allLessonContent = {
  ...lessonContent,
  ...lessonContent2,
  ...lessonContent3,
  ...lessonContent4,
  ...lessonContent5
};

// Простой парсер markdown для текста
function parseMarkdown(text) {
  if (!text) return '';
  
  // Разбиваем на части и обрабатываем
  const parts = [];
  let remaining = text;
  let key = 0;
  
  // Регулярка для **bold**, `code`, и обычного текста
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    // Текст до матча
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    
    const matched = match[0];
    if (matched.startsWith('**')) {
      // Bold
      parts.push(<strong key={key++}>{matched.slice(2, -2)}</strong>);
    } else if (matched.startsWith('`')) {
      // Code
      parts.push(<code key={key++}>{matched.slice(1, -1)}</code>);
    }
    
    lastIndex = regex.lastIndex;
  }
  
  // Остаток текста
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  
  return parts.length > 0 ? parts : text;
}

function LessonPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  // Скролл вверх при смене урока
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lessonId]);

  // Find lesson and its module
  let currentLesson = null;
  let currentModule = null;
  let lessonIndex = 0;
  let allLessons = [];

  // Build flat list of all lessons with references
  courseData.modules.forEach(module => {
    module.weeks.forEach(week => {
      week.lessons.forEach(lesson => {
        allLessons.push({
          ...lesson,
          module,
          week
        });
        if (lesson.id === lessonId) {
          currentLesson = lesson;
          currentModule = module;
          lessonIndex = allLessons.length - 1;
        }
      });
    });
  });

  if (!currentLesson) {
    return (
      <div className="not-found">
        <h1>Урок не найден</h1>
        <Link to="/" className="btn btn-primary">На главную</Link>
      </div>
    );
  }

  const prevLesson = lessonIndex > 0 ? allLessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < allLessons.length - 1 ? allLessons[lessonIndex + 1] : null;
  const moduleIndex = courseData.modules.findIndex(m => m.id === currentModule.id);

  // Получаем контент урока
  const content = allLessonContent[lessonId];

  return (
    <div className="lesson-page animate-fade-in" key={lessonId}>
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Главная</Link>
        <span className="breadcrumb-separator">›</span>
        <Link to={`/module/${currentModule.id}`}>{currentModule.title}</Link>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">{currentLesson.title}</span>
      </nav>

      {/* Lesson Header */}
      <header className="lesson-header">
        <div className="lesson-badges">
          <span className="badge module-badge">
            <span>{currentModule.icon}</span>
            Модуль {moduleIndex + 1}
          </span>
          {currentLesson.isPractice && (
            <span className="badge practice-badge">✍️ Практика</span>
          )}
          <span className="badge duration-badge">⏱️ {currentLesson.duration}</span>
        </div>
        <h1 className="lesson-title">{currentLesson.title}</h1>
        <p className="lesson-subtitle">{currentLesson.description}</p>
      </header>

      {/* Lesson Content */}
      <article className="lesson-content">
        {content ? (
          <>
            {/* Render sections */}
            {content.sections.map((section, index) => (
              <section key={index} className="content-section">
                {section.type === 'text' && (
                  <>
                    <h2>{section.title}</h2>
                    <div className="text-content">
                      {section.content.split('\n\n').map((paragraph, pIndex) => (
                        <p key={pIndex}>{parseMarkdown(paragraph)}</p>
                      ))}
                    </div>
                  </>
                )}
                
                {section.type === 'code' && (
                  <>
                    <h2>💻 {section.title}</h2>
                    <div className="code-block">
                      <div className="code-header">
                        <span className="code-lang">{section.language || 'Python'}</span>
                        <button 
                          className="copy-btn" 
                          onClick={() => navigator.clipboard.writeText(section.code)}
                        >
                          Копировать
                        </button>
                      </div>
                      <pre><code>{section.code}</code></pre>
                    </div>
                  </>
                )}
              </section>
            ))}

            {/* Tips */}
            {content.tips && content.tips.length > 0 && (
              <section className="content-section">
                <h2>💡 Полезные советы</h2>
                <div className="tips-container">
                  {content.tips.map((tip, index) => (
                    <div key={index} className="tip-card">
                      <span className="tip-icon">💡</span>
                      <p>{tip}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <>
            {/* Fallback content */}
            <section className="content-section">
              <h2>📖 Введение</h2>
              <p>В этом уроке мы изучим тему "{currentLesson.title}". {currentLesson.description}.</p>
            </section>

            <section className="content-section">
              <h2>📋 Что вы изучите</h2>
              <ul className="topics-list">
                <li>
                  <span className="topic-check">✓</span>
                  Основные концепции {currentLesson.title.toLowerCase()}
                </li>
                <li>
                  <span className="topic-check">✓</span>
                  Практическое применение на реальных примерах
                </li>
                <li>
                  <span className="topic-check">✓</span>
                  Типичные ошибки и как их избежать
                </li>
                <li>
                  <span className="topic-check">✓</span>
                  Лучшие практики и рекомендации
                </li>
              </ul>
            </section>

            <section className="content-section">
              <div className="coming-soon">
                <div className="coming-soon-icon">📝</div>
                <h3>Контент в разработке</h3>
                <p>Полное содержание этого урока будет добавлено в ближайшее время.</p>
              </div>
            </section>
          </>
        )}

        {/* Practice Placeholder */}
        {currentLesson.isPractice && (
          <section className="content-section practice-section">
            <h2>✍️ Практическое задание</h2>
            <div className="practice-placeholder">
              <div className="practice-icon">🚧</div>
              <h3>Интерактивная практика</h3>
              <p>
                Интерактивные задания с проверкой кода будут доступны в следующем обновлении. 
                Пока вы можете практиковаться самостоятельно, используя примеры из урока.
              </p>
            </div>
          </section>
        )}
      </article>

      {/* Lesson Navigation */}
      <nav className="lesson-nav">
        {prevLesson ? (
          <Link 
            to={`/lesson/${prevLesson.id}`}
            className="nav-btn prev"
          >
            <span className="nav-arrow">←</span>
            <div className="nav-content">
              <span className="nav-label">Предыдущий урок</span>
              <span className="nav-title">{prevLesson.title}</span>
            </div>
          </Link>
        ) : (
          <div></div>
        )}
        
        {nextLesson ? (
          <Link 
            to={`/lesson/${nextLesson.id}`}
            className="nav-btn next"
          >
            <div className="nav-content">
              <span className="nav-label">Следующий урок</span>
              <span className="nav-title">{nextLesson.title}</span>
            </div>
            <span className="nav-arrow">→</span>
          </Link>
        ) : (
          <Link to="/" className="nav-btn next complete">
            <div className="nav-content">
              <span className="nav-label">Поздравляем!</span>
              <span className="nav-title">Курс завершён</span>
            </div>
            <span className="nav-arrow">🎉</span>
          </Link>
        )}
      </nav>
    </div>
  );
}

export default LessonPage;
