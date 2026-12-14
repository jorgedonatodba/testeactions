import request from 'supertest';
import { app } from '../src/app';

describe('POST /users', () => {
  it('creates a user when payload is valid', async () => {
    const response = await request(app)
      .post('/users')
      .send({ email: 'sam@example.com', name: 'Sam' });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      data: {
        id: expect.any(String),
        email: 'sam@example.com',
        name: 'Sam'
      }
    });
  });

  it('returns 422 for invalid payload', async () => {
    const response = await request(app)
      .post('/users')
      .send({ email: 'sam@example.com' });

    expect(response.status).toBe(422);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});