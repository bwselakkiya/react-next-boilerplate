'use client';
import React from 'react';
import { useUser } from '../context/UserContext';

export default function Header() {
  const { user, logout } = useUser();

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1>Dashboard</h1>
      {user && (
        <div>
          <span className="mr-4">{user.name}</span>
          <button onClick={logout} className="bg-red-500 px-2 py-1 rounded">
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
