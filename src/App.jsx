import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ModulePage from './pages/ModulePage';
import LessonPage from './pages/LessonPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="module/:moduleId" element={<ModulePage />} />
          <Route path="lesson/:lessonId" element={<LessonPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
