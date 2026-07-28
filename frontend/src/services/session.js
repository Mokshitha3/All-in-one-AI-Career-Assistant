const STORAGE_KEY = "aca_session";

export const saveSession = (session) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
};

export const getSession = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const getToken = () => getSession()?.access_token;

export const clearSession = () => {
  localStorage.removeItem(STORAGE_KEY);
};
