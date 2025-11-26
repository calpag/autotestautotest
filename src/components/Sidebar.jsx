import { NavLink, useLocation } from 'react-router-dom';
import { courseData } from '../data/courseData';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();
  
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <NavLink to="/" className="logo">
          <span className="logo-icon">🐍</span>
          <div className="logo-text">
            <span className="logo-title">PyTest</span>
            <span className="logo-subtitle">Automation</span>
          </div>
        </NavLink>
      </div>
      
      <nav className="sidebar-nav">
        <div className="nav-section">
          <span className="nav-section-title">Модули курса</span>
          <ul className="nav-list">
            {courseData.modules.map((module, index) => (
              <li key={module.id}>
                <NavLink 
                  to={`/module/${module.id}`}
                  className={({ isActive }) => 
                    `nav-item ${isActive || location.pathname.includes(`/lesson/${module.id}-`) ? 'active' : ''}`
                  }
                >
                  <span className="nav-item-icon">{module.icon}</span>
                  <div className="nav-item-content">
                    <span className="nav-item-number">Модуль {index + 1}</span>
                    <span className="nav-item-title">{module.title}</span>
                  </div>
                  <span className="nav-item-duration">{module.duration}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="nav-section">
          <span className="nav-section-title">Ресурсы</span>
          <ul className="nav-list resources">
            <li>
              <a href="https://docs.pytest.org" target="_blank" rel="noopener noreferrer" className="nav-item resource">
                <span className="nav-item-icon">📚</span>
                <span className="nav-item-title">Документация Pytest</span>
                <span className="external-icon">↗</span>
              </a>
            </li>
            <li>
              <a href="https://selenium-python.readthedocs.io" target="_blank" rel="noopener noreferrer" className="nav-item resource">
                <span className="nav-item-icon">📚</span>
                <span className="nav-item-title">Selenium Docs</span>
                <span className="external-icon">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
      
      <div className="sidebar-footer">
        <div className="course-progress">
          <div className="progress-header">
            <span>Прогресс курса</span>
            <span className="progress-percent">0%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: '0%' }}></div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

