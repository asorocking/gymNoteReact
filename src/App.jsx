import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GymNote from './layouts/GymNote';
import KbjuPage from './pages/KbjuPage';

function App() {
  const [count, setCount] = useState(0)

  return (
      <Router>
          <div className="min-h-screen bg-slate-900 text-white">
              {/* Простая навигация (Таб-бар как в мобильных приложениях) */}
              <nav className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 p-4 flex justify-around z-50">
                  <Link to="/" className="text-slate-400 hover:text-orange-500 font-medium">Дневник</Link>
                  <Link to="/kbju" className="text-slate-400 hover:text-orange-500 font-medium">КБЖУ</Link>
              </nav>

              {/* Контент страниц */}
              <div className="pb-24"> {/* Отступ снизу, чтобы навигация не перекрывала контент */}
                  <Routes>
                      <Route path="/" element={<GymNote />} />
                      <Route path="/kbju" element={<KbjuPage />} />
                  </Routes>
              </div>
          </div>
      </Router>
  )
}

export default App
