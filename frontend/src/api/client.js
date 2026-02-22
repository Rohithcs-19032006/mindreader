const API = '/api';

function getToken() {
  return localStorage.getItem('mindreader-token');
}

export async function request(path, options = {}) {
  const url = path.startsWith('http') ? path : `${API}${path}`;
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText || 'Request failed');
  return data;
}

export const auth = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  signup: (body) => request('/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request('/auth/me'),
};

export const assessment = {
  getQuestions: () => request('/assessment/questions'),
  submit: (answers) => request('/assessment/submit', { method: 'POST', body: JSON.stringify({ answers }) }),
  history: () => request('/assessment/history'),
};

export const user = {
  getProfile: () => request('/user/profile'),
  updateProfile: (body) => request('/user/profile', { method: 'PATCH', body: JSON.stringify(body) }),
};

export const analytics = {
  overview: () => request('/analytics/overview'),
  trends: () => request('/analytics/trends'),
  users: () => request('/analytics/users'),
};
