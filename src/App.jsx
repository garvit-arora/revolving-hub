import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import HomePage from './pages/HomePage';
import DebtaiPage from './pages/DebtaiPage';
import SanchitPage from './pages/SanchitPage';
import BlogPost from './pages/BlogPost';
import SubmitIdea from './pages/SubmitIdea';
import JoinUs from './pages/JoinUs';
import './App.css';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/debtai" element={<DebtaiPage />} />
        <Route path="/sanchit" element={<SanchitPage />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/submit-idea" element={<SubmitIdea />} />
        <Route path="/join-us" element={<JoinUs />} />
      </Routes>
    </Router>
  );
}

export default App;
