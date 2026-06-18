'use client';

import { useEffect, useState } from 'react';
import EventCard from '@/components/EventCard';
import { fetchEvents } from '@/lib/api';

interface IEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  price: number;
}

export default function EventsPage() {
  const [events, setEvents] = useState<IEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents()
      .then(data => {
        if (data.length === 0) {
          setEvents([
            {
              id: 'mock-1',
              title: 'Global Tech Conference 2024',
              description: 'Join industry leaders to discuss the future of AI and software engineering.',
              category: 'Technology',
              date: new Date().toISOString(),
              price: 299,
            },
            {
              id: 'mock-2',
              title: 'React Masters Workshop',
              description: 'A deep dive into advanced Next.js patterns and React state management.',
              category: 'Workshop',
              date: new Date(Date.now() + 86400000).toISOString(),
              price: 150,
            }
          ]);
        } else {
          setEvents(data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Discover Events</h1>
      {loading ? (
        <p>Loading events...</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
