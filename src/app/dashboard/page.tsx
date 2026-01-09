'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '../../context/UserContext';
import Layout from '../../components/Layout';

export default function DashboardPage() {
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push('/login');
  }, [user]);

  if (!user) return null;

  return (
    <Layout>
<h2 className="text-3xl font-bold text-blue-600">Welcome {user.name}!</h2>
      <p>Email: {user.email}</p>
      {/* Add dashboard content here */}
    </Layout>
  );
}
