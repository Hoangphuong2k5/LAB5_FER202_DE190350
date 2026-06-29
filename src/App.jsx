import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarComponent from './components/NavbarComponent';
import Home from './pages/Home';
import News from './pages/News';
import Quiz from './pages/Quiz';
import CreateQuiz from './pages/CreateQuiz';
import Contact from './pages/Contact';
import About from './pages/About';

function App() {
  return (
    <Router>
      <NavbarComponent />
      
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/create-quiz" element={<CreateQuiz />} />
          <Route path="/create_quiz" element={<CreateQuiz />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <footer>
        <div className="container text-center">
          <p className="mb-2">© 2026 QuizzyPortal. All rights reserved.</p>
          <p className="mb-1" style={{ fontSize: '0.95rem', fontWeight: 500 }}>
            Sinh viên thực hiện: Amber - Lớp: A03
          </p>
          <p className="mb-0" style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            Môn học: FER202 - Lab 5 (React Router & Bootstrap)
          </p>
        </div>
      </footer>
    </Router>
  );
}

export default App;
