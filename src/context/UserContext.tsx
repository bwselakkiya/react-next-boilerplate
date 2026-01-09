'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { getUserFromLocalStorage, saveUserToLocalStorage, removeUserFromLocalStorage } from '../utils/localStorage';

interface User {
  name: string;
  email: string;
}

interface UserContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = getUserFromLocalStorage();
    if (storedUser) setUser(storedUser);
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    saveUserToLocalStorage(userData);
  };

  const logout = () => {
    setUser(null);
    removeUserFromLocalStorage();
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};
