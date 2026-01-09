'use client';
import React from 'react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-60 bg-gray-100 p-4">
      <nav className="flex flex-col space-y-2">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/page2">Page2</Link>
        {/* Add more links here */}
      </nav>
    </aside>
  );
}
