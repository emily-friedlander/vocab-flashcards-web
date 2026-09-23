import { useEffect, useState } from 'react';
import { getWords, addWord, defineWord, deleteWord } from '../api';

const EMPTY_FORM = { term: '', definition: '', example: '' };

function AddWordPage() {
  const [words, setWords] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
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

  async function handleGenerate() {
    const term = form.term.trim();
    if (!term) {
      setError('Enter a term first.');
      return;
    }

    setError('');
    setSuccess(false);
    try {
      setGenerating(true);
      const { definition, example } = await defineWord(term);
      setForm((f) => ({ ...f, definition, example: example || '' }));
    } catch (err) {
      setError(err.message);
    } finally {
      setGenerating(false);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      setDeletingId(id);
      await deleteWord(id);
      setWords((prev) => prev.filter((w) => w.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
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
    <div className="page">
      <form onSubmit={handleSubmit} className="add-word-form">
        <label>
          Term
          <input name="term" value={form.term} onChange={handleChange} />
        </label>
        <button type="button" className="generate-button" onClick={handleGenerate} disabled={generating}>
          {generating ? 'Asking Claude…' : 'Generate with AI'}
        </button>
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
              <div className="word-list-text">
                <strong>{word.term}</strong> — {word.definition}
                {word.example && <em> ({word.example})</em>}
                <span className="status">{word.status}</span>
              </div>
              <button
                type="button"
                className="delete-button"
                onClick={() => handleDelete(word.id)}
                disabled={deletingId === word.id}
              >
                {deletingId === word.id ? 'Deleting…' : 'Delete'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AddWordPage;
