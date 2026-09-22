import { useEffect, useState } from 'react';
import { getWords, addWord } from './api';
import './App.css';

const EMPTY_FORM = { term: '', definition: '', example: '' };

function App() {
  const [words, setWords] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWords();
  }, []);

  async function loadWords() {
    try {
      setLoading(true);
      setWords(await getWords());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const term = form.term.trim();
    const definition = form.definition.trim();
    const example = form.example.trim();

    if (!term || !definition) {
      setError('Term and definition are both required.');
      return;
    }

    try {
      setSubmitting(true);
      await addWord({ term, definition, example: example || undefined });
      setForm(EMPTY_FORM);
      setSuccess(true);
      await loadWords();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="app">
      <h1>Vocab Flashcards</h1>

      <form onSubmit={handleSubmit} className="add-word-form">
        <label>
          Term
          <input name="term" value={form.term} onChange={handleChange} />
        </label>
        <label>
          Definition
          <textarea name="definition" value={form.definition} onChange={handleChange} />
        </label>
        <label>
          Example (optional)
          <textarea name="example" value={form.example} onChange={handleChange} />
        </label>

        {error && <p className="message error">{error}</p>}
        {success && <p className="message success">Word added.</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add word'}
        </button>
      </form>

      <h2>Your words</h2>
      {loading ? (
        <p>Loading…</p>
      ) : words.length === 0 ? (
        <p>No words yet.</p>
      ) : (
        <ul className="word-list">
          {words.map((word) => (
            <li key={word.id}>
              <strong>{word.term}</strong> — {word.definition}
              {word.example && <em> ({word.example})</em>}
              <span className="status">{word.status}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
