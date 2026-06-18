export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'Admin' | 'Organizer' | 'Participant';
  createdAt: Date;
  updatedAt: Date;
}

export interface Event {
  id: string;
  organizerId: string;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  capacity: number;
  price: number;
  status: 'Draft' | 'Published' | 'Completed' | 'Cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  qrCode: string;
  status: 'Valid' | 'Used' | 'Cancelled';
  purchasedAt: Date;
}
