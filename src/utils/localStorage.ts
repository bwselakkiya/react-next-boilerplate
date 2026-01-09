// src/utils/localStorage.ts

const USER_KEY = 'app_user';

export const saveUserToLocalStorage = (user: { name: string; email: string }) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUserFromLocalStorage = (): { name: string; email: string } | null => {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const removeUserFromLocalStorage = () => {
  localStorage.removeItem(USER_KEY);
};
