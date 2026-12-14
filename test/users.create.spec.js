import request from 'supertest';
import { app } from '../src/app.js';
//import { createRequire } from 'node:module';
//const require = createRequire(import.meta.url);
//const request = require('supertest');
//const app = require('../src/app');

const req = request(app);

describe('POST /users', () => {

  it('creates a user when payload is valid', async () => {
    const response = await req
    .post('/users')
    .send({ email: 'bosta@example.com', name: 'Bosta' });

    expect(response.status).toBe(201)
    expect(response.body).toEqual({
      data: {
        id: expect.any(String),
        email: 'bosta@example.com',
        name: 'Bosta'
      }
    });
  });

  it('returns 422 for invalid payload', async () => {
    const response = await req
      .post('/users')
      .send({ email: 'sam@example.com' });

    expect(response.status).toBe(422);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('Teste da rota default', async () => {
    const response = await request(app)
      .get('/')

    expect(response.status).toBe(200);
    //expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  afterAll(async () => {
  await new Promise((resolve) => setTimeout(() => resolve(), 500)); // avoid jest open handle error
  app.closeServer();
});

});