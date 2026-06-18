'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchRole = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
        router.push('/login');
        } else {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            setRole(payload.role);
        } catch {
            router.push('/login');
        }
        }
    }
    fetchRole();
  }, [router]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
        <p className="text-lg">Welcome back. Your role is: <strong>{role}</strong></p>
        {role === 'Admin' && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">Admin Tools</h2>
            <ul className="list-disc pl-5">
              <li>Manage Users</li>
              <li>System Analytics</li>
            </ul>
          </div>
        )}
        {(role === 'Organizer' || role === 'Admin') && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">Organizer Tools</h2>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700">
              Create New Event
            </button>
          </div>
        )}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Your Tickets</h2>
          <p className="text-gray-500">You have not booked any tickets yet.</p>
        </div>
      </div>
    </div>
  );
}
