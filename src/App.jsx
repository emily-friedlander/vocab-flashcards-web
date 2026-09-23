import { NavLink, Route, Routes } from 'react-router-dom';
import AddWordPage from './pages/AddWordPage';
import FlashcardsPage from './pages/FlashcardsPage';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Vocab Flashcards</h1>

      <nav className="main-nav">
        <NavLink to="/" end>
          Add Word
        </NavLink>
        <NavLink to="/flashcards">Flashcards</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<AddWordPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
      </Routes>
    </div>
  );
}

export default App;
