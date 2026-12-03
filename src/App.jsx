import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import AddWordPage from './pages/AddWordPage';
import FlashcardsPage from './pages/FlashcardsPage';
import { getPassword, setPassword } from './api';
import './App.css';

function App() {
  const [unlocked, setUnlocked] = useState(() => Boolean(getPassword()));

  function handleUnlock(e) {
    e.preventDefault();
    const password = new FormData(e.target).get('password');
    if (!password) return;
    setPassword(password);
    setUnlocked(true);
  }

  if (!unlocked) {
    return (
      <div className="app">
        <h1>Vocab Flashcards</h1>
        <form onSubmit={handleUnlock} className="add-word-form">
          <label>
            Password
            <input type="password" name="password" autoComplete="current-password" />
          </label>
          <button type="submit">Unlock</button>
        </form>
      </div>
    );
  }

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
