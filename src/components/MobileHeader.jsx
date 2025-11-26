import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { courseData } from '../data/courseData';
import './MobileHeader.css';

function MobileHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="mobile-header">
        <NavLink to="/" className="mobile-logo">
          <span className="logo-icon">🐍</span>
          <span className="logo-title">PyTest Automation</span>
        </NavLink>
        <button 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          {courseData.modules.map((module, index) => (
            <NavLink
              key={module.id}
              to={`/module/${module.id}`}
              className="mobile-nav-item"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="mobile-nav-icon">{module.icon}</span>
              <div className="mobile-nav-content">
                <span className="mobile-nav-number">Модуль {index + 1}</span>
                <span className="mobile-nav-title">{module.title}</span>
              </div>
            </NavLink>
          ))}
        </nav>
      </div>

      {isMenuOpen && (
        <div className="mobile-overlay" onClick={() => setIsMenuOpen(false)} />
      )}
    </>
  );
}

export default MobileHeader;

