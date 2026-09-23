import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWords, updateWord } from '../api';

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function FlashcardsPage() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [includeKnown, setIncludeKnown] = useState(false);
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    loadWords();
  }, []);

  async function loadWords() {
    try {
      setLoading(true);
      const data = await getWords();
      setWords(data);
      startSession(data, includeKnown);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function startSession(pool, withKnown) {
    const eligible = withKnown ? pool : pool.filter((w) => w.status !== 'known');
    setQueue(shuffle(eligible));
    setIndex(0);
    setFlipped(false);
  }

  function handleToggleIncludeKnown() {
    const next = !includeKnown;
    setIncludeKnown(next);
    startSession(words, next);
  }

  function handleRestart() {
    startSession(words, includeKnown);
  }

  function advance() {
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  async function handleMark(status) {
    const word = queue[index];
    setWords((prev) => prev.map((w) => (w.id === word.id ? { ...w, status } : w)));
    advance();
    try {
      await updateWord(word.id, { status });
    } catch (err) {
      setError(err.message);
    }
  }

  const currentWord = queue[index];
  const sessionDone = !loading && queue.length > 0 && index >= queue.length;
  const noWordsAtAll = !loading && words.length === 0;
  const noEligibleWords = !loading && words.length > 0 && queue.length === 0;

  if (loading) {
    return <div className="page">Loading…</div>;
  }

  if (noWordsAtAll) {
    return (
      <div className="page empty-state">
        <p>No words yet.</p>
        <Link to="/" className="button-link">
          Add your first word
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <label className="include-known">
        <input type="checkbox" checked={includeKnown} onChange={handleToggleIncludeKnown} />
        Review known words
      </label>

      {error && <p className="message error">{error}</p>}

      {noEligibleWords ? (
        <div className="empty-state">
          <p>All caught up — every word is marked known.</p>
          <button onClick={handleToggleIncludeKnown}>Review known words</button>
        </div>
      ) : sessionDone ? (
        <div className="empty-state">
          <p>Session complete.</p>
          <button onClick={handleRestart}>Restart session</button>
        </div>
      ) : (
        <>
          <p className="progress">
            {index + 1} / {queue.length}
          </p>

          <div
            className={`flashcard ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
          >
            <div className="flashcard-face flashcard-front">
              <span className="term">{currentWord.term}</span>
              <span className="hint">Tap to reveal</span>
            </div>
            <div className="flashcard-face flashcard-back">
              <span className="definition">{currentWord.definition}</span>
              {currentWord.example && <span className="example">{currentWord.example}</span>}
            </div>
          </div>

          {flipped ? (
            <div className="mark-buttons">
              <button className="learning" onClick={() => handleMark('learning')}>
                Still learning
              </button>
              <button className="known" onClick={() => handleMark('known')}>
                Known
              </button>
            </div>
          ) : (
            <button className="skip-button" onClick={advance}>
              Next
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default FlashcardsPage;
