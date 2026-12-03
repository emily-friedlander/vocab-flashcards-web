const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const PASSWORD_KEY = 'vocab-password';

export function getPassword() {
  return localStorage.getItem(PASSWORD_KEY) || '';
}

export function setPassword(password) {
  localStorage.setItem(PASSWORD_KEY, password);
}

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getPassword()}`,
    },
    ...options,
  });

  if (res.status === 401) {
    setPassword('');
    window.location.reload();
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export function getWords() {
  return request('/words');
}

export function addWord(word) {
  return request('/words', {
    method: 'POST',
    body: JSON.stringify(word),
  });
}

export function updateWord(id, updates) {
  return request(`/words/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

export function deleteWord(id) {
  return request(`/words/${id}`, {
    method: 'DELETE',
  });
}

export function defineWord(term) {
  return request('/define', {
    method: 'POST',
    body: JSON.stringify({ term }),
  });
}
