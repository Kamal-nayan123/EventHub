import request from 'supertest';
import app from '../src/server';
import { InMemoryDatabase } from '../src/database/InMemoryDatabase';

describe('API Endpoints', () => {
  let db: InMemoryDatabase;
  let adminToken: string;

  beforeAll(() => {
    db = InMemoryDatabase.getInstance();
  });

  it('should register a new user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      role: 'Participant'
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('token');
  });

  it('should login an admin user', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'admin@eventsphere.com',
      password: 'admin'
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    adminToken = res.body.token;
  });

  it('should fetch public events', async () => {
    const res = await request(app).get('/api/events');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });

  it('should create an event as admin', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Test Event',
        description: 'Test Event Description',
        category: 'Test',
        date: new Date().toISOString(),
        location: 'Test Location',
        capacity: 10,
        price: 50
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toEqual('Test Event');
  });
});
